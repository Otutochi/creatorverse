import React from "react";
import { useEffect, useState } from "react";
import Card from "../components/Card";
import { supabase } from "../client";

const ShowCreators = () => {

    const [creators, setCreators] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        const fetchCreators = async () => {
            const { data, error } = await supabase
                .from("creators")
                .select("*");
                
            if(error) {
                console.error("Failed to fetch creators: ", error)
            } else {
                setCreators(data)
            }
            setIsLoading(false);
        };
        fetchCreators();
    },[])

    if(isLoading) return <h3>Fetching Creators...</h3>
    if(!creators) return <h3>No Creators Yet 😞</h3>

    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }} >
            {creators.map((creator) => (
                <Card 
                    key={creator.id}
                    id={creator.id}
                    name={creator.name}
                    imgURL={creator.imgURL}
                    description={creator.description}
                    youtubeHandle={creator.youtubeHandle}
                    twitterHandle={creator.twitterHandle}
                    instagramHandle={creator.instagramHandle}
                />
            ))}
        </div>
    )
}

export default ShowCreators;