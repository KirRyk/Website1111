import { useEffect, useState } from "react"
import { supabase } from "./supabase"

export default function Friends(){

    const [meID, setMeID] = useState()
    const [friends, setFriends] = useState([])

    //получаем наш id
    useEffect(() => {
        async function loadData() {
            const { data } = await supabase.auth.getUser();
            setMeID(data?.user?.id ?? null);
        }
        loadData();
    }, [])

    useEffect(()=>{
        if (!meID) return;
        
        async function loadFriends() {
            const {data} = await supabase
            .from("FriendshipChat")
            .select("id, requester_id, adresser_id, status")
            .or(`requester_id.eq.${meID}, adresser_id.eq.${meID}`)
            .eq("status", true)

            setFriends(data)
        }

        loadFriends()
    }, [meID])

    return (
        <div>
            <h1>Список друзей</h1>
            <ul>{friends.map((friend) => (
                <li key={friend.id}>{friend.requester_id}</li>
            ))}</ul>
        </div>
    )
}