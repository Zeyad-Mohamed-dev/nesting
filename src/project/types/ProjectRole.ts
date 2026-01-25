import { registerEnumType } from "@nestjs/graphql";

export enum ProjectRole {
    OWNER="OWNER",
    ADMIN="ADMIN",
    CONTRIBUTOR="CONTRIBUTOR",
    VIEWER="VIEWER"
}

registerEnumType(ProjectRole, {
    name: "ProjectRole"
})