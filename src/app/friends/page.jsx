import Image from "next/image";
import Link from "next/link";
import React from "react";

const FriendPage = async () => {
  const res = await fetch("http://localhost:3000/friends.json");
  const friends = await res.json();

  return (
    <div className="w-10/12 mx-auto">
      <h2 className="text-2xl font-bold">Your friends</h2>

      <div className="grid grid-cols-4 gap-3">
        {friends.map((friend) => (
          <Link href={`/friends/${friend.id}`}
            key={friend.id}
            className="border border-gray-300 p-5 text-center rounded-2xl shadow-2xl"
          >
            <Image
              className="mx-auto rounded-full"
              src={friend.picture}
              alt={friend.name}
              width={100}
              height={100}
            />

            <h3 className="text-xl font-bold">{friend.name}</h3>
            <p className="text-gray-400">{friend.days_since_contact}d ago</p>
            <p className="bg-emerald-200 rounded-3xl">{friend.tags}</p>
            <p>{friend.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FriendPage;
