import { getUserById } from "../_data/users";

export async function getUserByIdAction(id) {
    return await getUserById(id);
}
