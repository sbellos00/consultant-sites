/**
 * Database ID mapping by slug prefix
 *
 * Slug format: [prefix]-[name]
 * - o1, o2, ... o13 = Open databases
 * - c1, c2, ... c34 = Closed databases
 *
 * Example: "o5-john-smith" → Open_5 database
 */

export const DATABASE_MAPPING: Record<string, string> = {
  // Open databases
  "o1": "2c9e76809dce808a9535c9c73d0476b8",
  "o2": "2c9e76809dce8086a112d3c4323202d9",
  "o3": "2c9e76809dce80c18749c9f02ba6232e",
  "o4": "0804cad335a14da0a38320c9a474f4dc",
  "o5": "2c9e76809dce8080a18fc2c95415b20d",
  "o6": "2c9e76809dce809e99f7e8a0bc083525",
  "o7": "2c9e76809dce8067b73ee5b6e7048527",
  "o8": "2c9e76809dce8015bf6bef7683c50e70",
  "o9": "2c9e76809dce80c8847ccf81db77c27d",
  "o10": "2c9e76809dce80858f2eeda7356b94ef",
  "o11": "2c9e76809dce80fdbf75e59ee2380b42",
  "o12": "2c9e76809dce806ebab1ca677324938a",
  "o13": "2c9e76809dce80609864c53ed3925f5d",

  // Closed databases
  "c1": "2c9e76809dce80018c34cf71b2ec7609",
  "c2": "2c9e76809dce8018a880dc14b8442686",
  "c3": "2c9e76809dce8064b07ee8a37a4c0e8c",
  "c4": "2c9e76809dce807abdeafbe773f71c7a",
  "c5": "2c9e76809dce804ba7ccee45e4a5b3c0",
  "c6": "2c9e76809dce80b6a5fbe83c993ef416",
  "c7": "2c9e76809dce80d59e5ef56b9f7c096b",
  "c8": "2c9e76809dce8047a4fec58f05d7d86c",
  "c9": "2c9e76809dce80b6a3e3da6a0327089b",
  "c10": "2c9e76809dce8083bc4cf15fb2baebf5",
  "c11": "2c9e76809dce806a9f90dec860fdf5e5",
  "c12": "2c9e76809dce8033b3cafe445d3e47ad",
  "c13": "2c9e76809dce80e1a093fe3d484bf651",
  "c14": "2c9e76809dce80daa7b2d6dca39b8168",
  "c15": "2c9e76809dce80ee933ddcf95d1ce315",
  "c16": "2c9e76809dce80e4a3d5fd75ac37b1a9",
  "c17": "2c9e76809dce80a3b12fd3dc9c519edf",
  "c18": "2c9e76809dce804fa597fa02fc3aba6d",
  "c19": "2c9e76809dce8012870ffa8195ae52e4",
  "c20": "2cae76809dce80f7b5c8f635fd9a0c16",
  "c21": "2cae76809dce8090bf06ccc3d5cb3923",
  "c22": "2cae76809dce80b9b6cfdd0645ee891a",
  "c23": "2cae76809dce80dc99cbf3d0f5d155ef",
  "c24": "2cae76809dce8059b6a5d2e3cfe1a86a",
  "c25": "2cae76809dce8027a227d49333ab23f5",
  "c26": "2cae76809dce8030a660f52e16bef9ab",
  "c27": "2cae76809dce80d5b303f6aa81bad674",
  "c28": "2cae76809dce80548090d10e4e190bc7",
  "c29": "2cae76809dce8066ae97f2ffb2199eda",
  "c30": "2cae76809dce80268b0ee0b40a43ebda",
  "c31": "2cae76809dce806388f4ff8147c28f7f",
  "c32": "2cae76809dce80d49720d64eb9c28de0",
  "c33": "2cae76809dce80af902def941be2f65c",
  "c34": "2cae76809dce809b835cfb7343b89c85",
};

/**
 * Extract the database prefix from a slug
 * Example: "c21-john-smith" → "c21"
 */
export function extractPrefixFromSlug(slug: string): string | null {
  const match = slug.match(/^([oc]\d+)-/);
  return match ? match[1] : null;
}

/**
 * Get the database ID for a given slug
 * Returns null if prefix not found in mapping
 */
export function getDatabaseIdFromSlug(slug: string): string | null {
  const prefix = extractPrefixFromSlug(slug);
  if (!prefix) return null;
  return DATABASE_MAPPING[prefix] || null;
}
