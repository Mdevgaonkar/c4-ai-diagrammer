
// This custom base64-like encoding is required by the PlantUML server.
// It uses a specific character set and handles padding differently.
function encode64(data: Uint8Array): string {
    const PLANTUML_CHAR_MAP = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_';
    let r = "";
    for (let i = 0; i < data.length; i += 3) {
        if (i + 2 == data.length) {
            r += append3bytes(data[i], data[i+1], 0);
        } else if (i + 1 == data.length) {
            r += append3bytes(data[i], 0, 0);
        } else {
            r += append3bytes(data[i], data[i+1], data[i+2]);
        }
    }

    function append3bytes(b1: number, b2: number, b3: number): string {
        const c1 = b1 >> 2;
        const c2 = ((b1 & 3) << 4) | (b2 >> 4);
        const c3 = ((b2 & 15) << 2) | (b3 >> 6);
        const c4 = b3 & 63;
        return PLANTUML_CHAR_MAP.charAt(c1) + PLANTUML_CHAR_MAP.charAt(c2) + PLANTUML_CHAR_MAP.charAt(c3) + PLANTUML_CHAR_MAP.charAt(c4);
    }
    return r;
}

export async function encodePlantUML(puml: string): Promise<string> {
  if (!puml) return "";

  try {
    const textEncoder = new TextEncoder();
    const data = textEncoder.encode(puml);

    const compressedStream = new Response(data).body!.pipeThrough(
      new CompressionStream('deflate-raw')
    );
    
    const reader = compressedStream.getReader();
    const chunks = [];
    let totalLength = 0;
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        totalLength += value.length;
    }

    const compressed = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
        compressed.set(chunk, offset);
        offset += chunk.length;
    }

    return encode64(compressed);
  } catch (error) {
    console.error("Failed to encode PlantUML:", error);
    return "";
  }
}
