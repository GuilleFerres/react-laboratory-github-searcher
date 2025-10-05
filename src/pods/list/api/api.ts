import { Member } from "@/pods/list/api/api.model";

export const getMembers = async (): Promise<Member[]> => {
    const response = await fetch(`https://api.github.com/orgs/lemoncode/members`);
    if (!response.ok) {
        throw new Error("Failed to fetch members");
    }
    return response.json();
}

export const getMemberByCompany = async (company: string): Promise<Member[]> => {
    const response = await fetch(`https://api.github.com/orgs/${company}/members`);
    if (!response.ok) {
        throw new Error("Failed to fetch members by company");
    }
    return response.json();
}