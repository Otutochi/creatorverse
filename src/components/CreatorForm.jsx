import { useEffect, useState } from "react";

const CreatorForm = ({
    initialValues,
    onSubmit,
    submitLabel = "Submit",
    isSubmitting = false,
}) => {
    const [values, setValues] = useState(initialValues);

    useEffect(() => {
        setValues(initialValues);
    }, [initialValues]);

    const handleChange = (field, value) => {
        setValues((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { youtubeHandle, twitterHandle, instagramHandle } = values;
        if (!(youtubeHandle || twitterHandle || instagramHandle)) {
        alert("Please provide at least one social media handle!");
        return;
        }

        await onSubmit(values);
    };

    return (
        <div
            style={{
                width: "500px",
                margin: "40px auto",
                marginBottom: "0",
                padding: "20px",
                borderRadius: "12px",
                color: "#000000"            
            }}
        >
            <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
                {/* Name */}
                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                <label htmlFor="name" style={{ textAlign: "left" }}>
                    Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={(e) => handleChange(e.target.name, e.target.value)}
                    required
                    style={{
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    backgroundColor: "#f2f2f2",
                    color: "#000000",
                    }}
                />
                </div>

                {/* Image */}
                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                <label htmlFor="imgURL" style={{ textAlign: "left" }}>
                    Image
                </label>
                <input
                    type="text"
                    id="imgURL"
                    name="imgURL"
                    value={values.imgURL}
                    onChange={(e) => handleChange(e.target.name, e.target.value)}
                    required
                    style={{
                    padding: "10px",
                    borderRadius: "6px",
                    border: "1px solid #ccc",
                    backgroundColor: "#f2f2f2",
                    color: "#000000",
                    }}
                />
                </div>

                {/* Description */}
                <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
                <label htmlFor="description" style={{ textAlign: "left" }}>
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    value={values.description}
                    onChange={(e) => handleChange(e.target.name, e.target.value)}
                    required
                    rows={4}
                    style={{
                        padding: "10px",
                        borderRadius: "6px",
                        border: "1px solid #ccc",
                        backgroundColor: "#f2f2f2",
                        color: "#000000",
                    }}
                />
            </div>

            {/* YouTube */}
            <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
            <label htmlFor="youtubeHandle" style={{ textAlign: "left" }}>
                YouTube
            </label>
            <input
                type="text"
                id="youtubeHandle"
                name="youtubeHandle"
                value={values.youtubeHandle}
                onChange={(e) => handleChange(e.target.name, e.target.value)}
                style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#f2f2f2",
                color: "#000000",
                }}
            />
            </div>

            {/* Twitter/X */}
            <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
            <label htmlFor="twitterHandle" style={{ textAlign: "left" }}>
                Twitter
            </label>
            <input
                type="text"
                id="twitterHandle"
                name="twitterHandle"
                value={values.twitterHandle}
                onChange={(e) => handleChange(e.target.name, e.target.value)}
                style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#f2f2f2",
                color: "#000000",
                }}
            />
            </div>

            {/* Instagram */}
            <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
            <label htmlFor="instagramHandle" style={{ textAlign: "left" }}>
                Instagram
            </label>
            <input
                type="text"
                id="instagramHandle"
                name="instagramHandle"
                value={values.instagramHandle}
                onChange={(e) => handleChange(e.target.name, e.target.value)}
                style={{
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#f2f2f2",
                color: "#000000",
                }}
            />
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                style={{
                    marginTop: "16px",
                    padding: "12px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#555555",
                    color: "#fff",
                    fontWeight: "bold",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    opacity: isSubmitting ? 0.7 : 1,
                }}
            >
            {isSubmitting ? "Working..." : submitLabel}
            </button>
        </form>
        </div>
    );
}

export default CreatorForm;