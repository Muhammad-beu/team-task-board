package com.teamtaskboard.member;

/** What the API sends for a team member. */
public record MemberResponse(
        String id,
        String name,
        String firstName,
        String initials,
        String role,
        String avatarBg,
        String avatarInk) {

    public static MemberResponse from(Member member) {
        return new MemberResponse(
                member.getId(),
                member.getFullName(),
                member.getFirstName(),
                member.getInitials(),
                member.getRole(),
                member.getAvatarBg(),
                member.getAvatarInk());
    }
}
