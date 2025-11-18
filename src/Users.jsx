import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { Link } from "react-router-dom";

export default function Users() {
    const [profiles, setProfiles] = useState([])
    const [meID, setMeID] = useState("")
    const [friendProcess, setFriendProcess] = useState([])
    const [friendTrue, setFriendTrue] = useState([])

    useEffect(() => {
        async function loadData() {
            const { data } = await supabase.auth.getUser();
            setMeID(data?.user?.id ?? null);
        }
        loadData();
    }, [])

    useEffect(()=>{
        async function load() {
            const {data} = await supabase.from("Profiles").select("id, email")
            setFriendTrue(data)
        }

        load()
    }, [])

    //Кто уже в друзях
    useEffect(()=>{
        async function loadData(){
            const {data} = await supabase
            .from("FriendshipChat")
            .select("id, requester_id, adresser_id, status")
            .or(`requester_id.eq.${meID}, adresser_id.eq.${meID}`)
            .eq("status", false)

            setFriendTrue(data)
        }

        loadData
    }, [meID])

    //Кто отправил заявку в друзья
    useEffect(()=>{
        async function loadData(){
            const {data} = await supabase
            .from("FriendshipChat")
            .select("id, requester_id, adresser_id, status")
            .or(`requester_id.eq.${meID}, adresser_id.eq.${meID}`)
            .eq("status", true)

            setFriendProcess(data)
        }

        loadData
    }, [meID])

    return (
        <div>
        <h2>Users</h2>
        <ul>
            {profiles.map((element) => (
                <li key={element.id}>
                    <Link to={`/chat/${element.id}`}>{element.email}</Link>
                    <button>Set as friend</button>
                    </li>
                ))}
        </ul>
    </div>
    )
}