import { useAtom } from "jotai";
import React from "react";
import { loadableUserAtom } from "./atoms";

const UserInfo = () => {
  const [user] = useAtom(loadableUserAtom);
  console.log("🚀 ~ UserInfo ~ user:", user);
  /*
{
state: 'loading' | 'hasData | 'hasError',
data?: ,
error: ,
}
*/
  if (user.state === "hasError") {
    return <h1>An error occured</h1>;
  }
  if (user.state === "loading") {
    return <h1>Loading...</h1>;
  }
  return (
    <div>
      <h1>UserInfo</h1>
      <p> Name: {user.data.firstName}</p>
      <p> Email: {user.data.email}</p>
    </div>
  );
};

export default UserInfo;
