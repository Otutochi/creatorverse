import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../client";
import CreatorForm from "../components/CreatorForm";

const AddCreator = () => {

    const initialCreatorState = {
        name: "",
        imgURL: "",
        description: "",
        youtubeHandle: "",
        twitterHandle: "",
        instagramHandle: ""
    };
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleAdd = async (values) => {
        setIsSubmitting(true);

        const { data, error } = await supabase
            .from('creators')
            .insert([values])
            .select();

        setIsSubmitting(false);

        if (error) {
            console.error("Failed to add creator: ", error);
            alert("Failed to add creator!");
        } else {
            console.log("Creator added: ", data);
            navigate("/");
        }
    }
    
    return (
        <CreatorForm 
            initialValues={initialCreatorState}
            onSubmit={handleAdd}
            submitLabel="Add Creator"
            isSubmitting={isSubmitting}
        />
    )
}

export default AddCreator;