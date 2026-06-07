import prisma from "../../lib/db.js";

function normalizePair(a, b) {
  return a < b ? [a, b] : [b, a];
}

export const sendFriendRequest = async (senderId, receiverId) => {
  if (!receiverId) throw new Error("Receiver id is required");

  if (senderId === receiverId)
    throw new Error("Sender and receiver cannot be the same");

  const [u1, u2] = normalizePair(senderId, receiverId);

  const existingFriend = await prisma.friend.findFirst({
    where: {
      userId1: u1,
      userId2: u2,
    },
    select: {
      id: true,
    },
  });
  if (existingFriend) throw new Error("You are already friends");

  const existing = await prisma.friend.findFirst({
    where: {
      OR: [
        { senderId, receiverId },
        { senderId: receiverId, receiverId: senderId },
      ],
    },
  });
  if (existing) {
    throw new Error("friend request already exists");
  }
  await prisma.friendRequest.create({
    data: {
      senderId,
      receiverId,
      status: "PENDING",
    },
  });

  return { success: true, message: "Friend request sent successfully" };
};

export const getFriendsDetailed = async (userId) => {
  const links = await prisma.friend.findMany({
    where: {
      OR: [{ userId1: userId }, { userId2: userId }],
    },
    include: {
      user1: {
        select: {
          id: true,
          name: true,
          image: true,
          email: true,
        },
      },
      user2: {
        select: {
          id: true,
          name: true,
          image: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return links.map((l) => ({
    ...l,   
    friend: l.user1.id === userId ? l.user2 : l.user1,
  }));
};

export const discoverUsers = async (userId, search = "") => {
  const q = search.trim();
  const users = await prisma.user.findMany({
    where: {
      id: { not: userId },
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { email: { contains: q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    select: {
      id: true,
      name: true,
      image: true,
      email: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 50,
  });
  if (users.length === 0) return [];

  const ids = users.map((u) => u.id);

  const friendPairs = ids.map((otherId) => {
    const [u1, u2] = normalizePair(userId, otherId);
    return { userId1: u1, userId2: u2 };
  });

  const [friends, outgoing, incoming] = await Promise.all([
    prisma.friend.findMany({
      where: { OR: friendPairs },
      select: {
        userId1: true,
        user2: true,
      },
    }),

    prisma.friendRequest.findMany({
      where: {
        senderId: userId,
        receiverId: {
          in: ids,
        },
        select: {
          receiverId: true,
          id: true,
        },
      },
    }),
    prisma.friendRequest.findMany({
      where: {
        receiverId: userId,
        senderId: {
          in: ids,
        },
        select: {
          senderId: true,
          id: true,
        },
      },
    }),
  ]);

  const friendSet = new Set(
    friends.map((f) => {
      const [u1, u2] = normalizePair(f.userId1, f.userId2);
      return `${u1}:${u2}`;
    }),
  );

  const outgoingSet = new Set(outgoing.map((r) => r.receiverId));
  const incomingSet = new Set(incoming.map((r) => r.senderId));

  return users.map((u) => {
    const [u1, u2] = normalizePair(userId, u.id);
    const key = `${u1}:${u2}`;
    let relationship = "NONE";
    let friendRequestId = null;

    if (friendSet.has(key)) {
      relationship = "FRIEND";
    } else if (outgoingSet.has(u.id)) {
      relationship = "REQUEST_SENT";
      friendRequestId = outgoing.find((r) => r.receiverId === u.id)?.id || null;
    } else if (incomingSet.has(u.id)) {
      relationship = "REQUEST_RECEIVED";
      friendRequestId = incoming.find((r) => r.senderId === u.id)?.id || null;
    }
    return {
      ...u,
      relationship,
      friendRequestId,
    };
  });
};
