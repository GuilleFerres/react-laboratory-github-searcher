import * as am from "@/pods/list/api/api.model";
import * as vm from "./list.vm";

export const mapMemberFromApiToVm = (data: am.Member): vm.Member => {
    return {
        id: data.id,
        login: data.login,
        avatar_url: data.avatar_url,
    };
}

export const mapMembersFromApiToVm = (data: am.Member[]): vm.Member[] => {
    return data.map(mapMemberFromApiToVm);
}