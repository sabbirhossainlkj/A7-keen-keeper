import Image from "next/image";
import callpng from "../../../assets/call.png";
import textpng from "../../../assets/text.png";
import videopng from "../../../assets/video.png";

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
  const getStatusColor = (status) => {
    if (status === "overdue") return "bg-[#EF4444] text-white";
    if (status === "almost due") return "bg-[#EFAD44] text-white";
    if (status === "on-track") return "bg-[#244D3F] text-white";
    return "bg-blue-200 text-blue-800";
  };

  return (
    <div className=" border-gray-400 my-7 w-10/12 mx-auto grid grid-cols-2 gap-3">
      <div className="space-y-3">
        <div className=" text-center p-7 rounded-2xl shadow-2xl bg-gray-100 space-y-2">
          <Image
            className=" rounded-full mx-auto"
            src={friend.picture}
            alt={friend.name}
            width={100}
            height={100}
          />
          <h3 className="text-xl font-bold">{friend.name}</h3>
          <p
            className={`px-3 py-1 mt-3 rounded-full inline-block ${getStatusColor(friend.status)}`}
          >
            {friend.status}
          </p>
          <p className="bg-emerald-200 rounded-full">{friend.tags}</p>
          <p className="text-gray-400">{friend.bio}</p>
          <p className="text-gray-400">{friend.email}</p>
        </div>
        <div className="flex flex-col space-y-2 ">
          <button className="btn shadow-2xl">⏰ Snooze 2 Weeks</button>
          <button className="btn shadow-2xl">📦 Archive</button>
          <button className="btn shadow-2xl">🗑️ Delete</button>
        </div>
      </div>
      <div className=" space-y-6">
        <div className=" grid grid-cols-3 gap-4 text-center">
          <div className="shadow-2xl p-5 bg-gray-100 rounded-2xl">
            <h2 className="font-bold text-xl">62</h2>
            <p>Days Since Contact</p>
          </div>
          <div className="shadow-2xl p-5 bg-gray-100 rounded-2xl">
            <h2 className="font-bold text-xl">30</h2>
            <p>Goal (Days)</p>
          </div>
          <div className="shadow-2xl p-5 bg-gray-100 rounded-2xl">
            <h2 className="font-bold text-xl text-[#244D3F]">Feb 27, 2026</h2>
            <p>Next Due</p>
          </div>
        </div>
        <div className="flex justify-between items-center  shadow-2xl rounded-2xl p-5">
          <div>
            <p className="text-emerald-600">Relationship Goal</p>
            <p>
              Connect every{" "}
              <span className="font-bold text-emerald-900">30 days</span>{" "}
            </p>
          </div>
          <button className="btn shadow-2xl">Edit</button>
        </div>
        <p className="text-emerald-600">Quick Check-In</p>
        <div className=" flex justify-between items-center rounded-2xl shadow-2xl">
          <div className="shadow-2xl btn   rounded-2xl font-bold border border-gray-300 py-9">
            <li>
              <Image src={callpng} alt="Call" width={30} height={20} />
            </li>
            <p>Call</p>
          </div>
          <div className="shadow-2xl btn  rounded-2xl font-bold border border-gray-300 py-9">
            <li>
              <Image src={textpng} alt="Call" width={30} height={20} />
            </li>
            <p>Text</p>
          </div>
          <div className="shadow-2xl  btn rounded-2xl font-bold border border-gray-300 py-9">
            <li>
              <Image src={videopng} alt="Call" width={30} height={20} />
            </li>
            <p>Video</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendsDetails;
