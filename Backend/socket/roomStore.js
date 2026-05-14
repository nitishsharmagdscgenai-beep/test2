/** @type {Record<string, { password: string, members: string[], createdAt: number, timeout: ReturnType<typeof setTimeout> | null }>} */
export const rooms = {};

/** @type {Record<string, { id: string, name: string }[]>} */
export const usersInRoom = {};

export function generateRoomCode() {
  let code;
  do {
    code = Math.floor(100000 + Math.random() * 900000).toString();
  } while (rooms[code]);
  return code;
}
