package com.teamtaskboard.member;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** A person on the team. Every task belongs to exactly one member. */
@Entity
@Table(name = "members")
public class Member {

    @Id
    private String id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String initials;

    @Column(nullable = false)
    private String role;

    @Column(name = "avatar_bg", nullable = false)
    private String avatarBg;

    @Column(name = "avatar_ink", nullable = false)
    private String avatarInk;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    protected Member() {
        // for JPA
    }

    public Member(String id, String fullName, String firstName, String initials, String role,
                  String avatarBg, String avatarInk, int sortOrder) {
        this.id = id;
        this.fullName = fullName;
        this.firstName = firstName;
        this.initials = initials;
        this.role = role;
        this.avatarBg = avatarBg;
        this.avatarInk = avatarInk;
        this.sortOrder = sortOrder;
    }

    public String getId() { return id; }
    public String getFullName() { return fullName; }
    public String getFirstName() { return firstName; }
    public String getInitials() { return initials; }
    public String getRole() { return role; }
    public String getAvatarBg() { return avatarBg; }
    public String getAvatarInk() { return avatarInk; }
    public int getSortOrder() { return sortOrder; }
}
