import Link from "next/link";
import { Card } from "./components/basics";
import { Delete, Get_All, New_User } from "./components/db";


export default async function Home() {
  const users = await Get_All()
  return (
    <div className="grid grid-cols-3 grid-rows-3">
      <Card className=" flex grow col-start-2 row-start-1">
        <form action={New_User}>
          <div>name</div>
          <input className="border rounded-md" type="text" name="name" />
          <div>age</div>
          <input className="border rounded-md" type="number" name="age" />
          <div>Password</div>
          <input className="border rounded-md" type="text" name="password" />
          <button className="border  mx-3 px-5 rounded-2xl bg-gray-50 hover:bg-gray-200">Enter</button>
        </form>
      </Card>
      <Card className=" flex flex-col grow col-start-1 row-start-3 col-span-3" >
          {users.map((elem)=>(
            <Link key={elem.id} href={`/user/${elem.id}`}>
              <Card className="flex flex-row justify-between hover:bg-gray-200">
                <div>{elem.name}</div>
                <div>{elem.age}</div>
                <div>{elem.password}</div>
                <form action={Delete.bind(null,elem.id)}>
                  <button className="border rounded-md px-2">delete</button>
                </form>
              </Card>
            </Link>  
          ))}
      </Card>
    </div>
  );
}
