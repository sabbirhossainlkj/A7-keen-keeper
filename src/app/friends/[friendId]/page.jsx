const FriendsDetails = async ({ params }) => {
  const { friendId } = await params;
  console.log(friendId);

  const res = await fetch("http://localhost:3000/friends.json");
  const friends = await res.json();
  console.log(friends, friendId);

  const friend = friends.find((f) => String(f.id) === String(friendId));

  if (!friend) {
    return <h1>Friend not found</h1>;
  }

  return (
    <div>
      <h1>{friend.name}</h1>
      <p>{friend.email}</p>
      <p>{friend.phone}</p>
    </div>
  );
};

export default FriendsDetails;
