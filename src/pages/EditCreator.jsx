import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { supabase } from "../client";
import CreatorForm from "../components/CreatorForm";

const EditCreator = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const [creator, setCreator] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const getCreator = async () => {
            setIsLoading(true)
            const { data, error } = await supabase
                .from("creators")
                .select("*")
                .eq("id", id)
                .single();

            if(error) {
                console.error("Failed to get creator", error);
            } else {
                setCreator(data);
            }
            setIsLoading(false);
        };
        getCreator();
    }, [id]);

    const handleUpdate = async (values) => {
        setIsSubmitting(true);

        const payload = {
            name: values.name ?? "",
            imgURL: values.imgURL ?? "",
            description: values.description ?? "",
            youtubeHandle: values.youtubeHandle ?? "",
            twitterHandle: values.twitterHandle ?? "",
            instagramHandle: values.instagramHandle ?? "",
        };

        const { data, error } = await supabase
            .from("creators")
            .update(payload)
            .eq("id", id)

        if(error) {
            console.error("Failed to update creator", error);
            alert("Failed to update creator!");
        } else {
            console.log("Successfully updated creator", data);
            navigate(`/viewCreator/${id}`);
        }
        setIsSubmitting(false);
    }

    const handleDelete = async () => {
        const ok = window.confirm("Delete this creator? This cannot be undone.");
        if (!ok) return;

        setIsDeleting(true);
        
        const { error } = await supabase
            .from("creators")
            .delete()
            .eq("id", id);

        if (error) {
            console.error("Failed to delete creator", error);
            alert("Failed to delete creator!");
        } else {
            navigate("/");
        }
        setIsDeleting(false);
    }

    if(isLoading) return <h3>Getting Creator...</h3>
    if (!creator) {
        return (
        <div style={{ padding: 24, textAlign: "center" }}>
            <h3>Creator not found</h3>
            <Link to="/" style={{ color: "#4a90e2" }}>Go back</Link>
        </div>
        );
    }

    return (
      <div>
        <CreatorForm
          initialValues={creator}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          isSubmitting={isSubmitting}
        />

        <div style={{ width: "500px", margin: "0 auto" }}>
          <button
            onClick={handleDelete}
            disabled={isDeleting || isSubmitting}
            style={{
                padding: "12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: "#555555",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                width: "100%"
            }}
          >
            {isDeleting ? "Deleting…" : "Delete Creator"}
          </button>
        </div>
      </div>
    )
}

export default EditCreator;