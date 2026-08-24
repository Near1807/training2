"use server"

import { Card } from "@/app/components/basics";
import { ChangeInfo, Get_Info } from "@/app/components/db"


export default async function Users({ params }: { params: Promise<{id: string }> }) {
    const {id} = await params
    const data = await Get_Info(id)
    return(
        <>
            {data.map((elem) => (
                <form action={ChangeInfo.bind(null,id)}>
                    <Card className="flex flex-row justify-between">
                    <input className="border border-md" type="text" name="name" defaultValue={elem.name}/>
                    <input className="border border-md" type="number" name="age" defaultValue={elem.age}/>
                    <input className="border border-md" type="text" name="password" defaultValue={elem.password}/>
                    </Card>
                    <button>Save Changes</button>
                </form>
            ))}
        </>
    );
}