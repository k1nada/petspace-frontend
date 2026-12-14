import { describe, expect, it } from "vitest";
import { User } from "@/types";
import { getRelationshipStatus } from "./friends";

const currentUser: User = {
  id: "me",
  username: "me",
  name: "Me",
  friends: [{ id: "friend", username: "friend", name: "Friend" }],
  sentRequests: ["pending"],
  following: ["followed", "friend"],
};

describe("getRelationshipStatus", () => {
  it("marks a friend only as friend", () => {
    expect(getRelationshipStatus(currentUser, "friend")).toEqual({
      isFriend: true,
      isPending: false,
      isFollowing: false,
    });
  });

  it("marks a sent request as pending", () => {
    expect(getRelationshipStatus(currentUser, "pending").isPending).toBe(true);
  });

  it("marks a followed user as following", () => {
    expect(getRelationshipStatus(currentUser, "followed").isFollowing).toBe(
      true,
    );
  });

  it("works without current user", () => {
    expect(getRelationshipStatus(null, "friend").isFriend).toBe(false);
  });
});
