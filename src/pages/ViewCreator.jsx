import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../client";

const ViewCreator = () => {
    const { id } = useParams();
    const [creator, setCreator] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const getCreator = async () => {
        setIsLoading(true);
        const { data, error } = await supabase
            .from("creators")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error("Failed to get creator", error);
            setCreator(null);
        } else {
            setCreator(data);
        }
        setIsLoading(false);
        };

        getCreator();
    }, [id]);

    if (isLoading) {
        return (
        <div style={{ padding: 24, textAlign: "center" }}>
            <h3>Loading creator…</h3>
        </div>
        );
    }

    if (!creator) {
        return (
        <div style={{ padding: 24, textAlign: "center" }}>
            <h3>Creator not found</h3>
            <Link to="/" style={{ color: "#4a90e2" }}>Go back</Link>
        </div>
        );
    }

    const {
        name = "",
        imgURL = "",
        description = "",
        youtubeHandle = "",
        twitterHandle = "",
        instagramHandle = "",
    } = creator;

    const containerStyle = {
        padding: 32,
        maxWidth: 900,
        margin: "0 auto",
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        flexWrap: "wrap",
        textAlign: "left",
    };
    const imageContainerStyle = {
        flex: "0 0 280px",
        minWidth: 0,
        maxWidth: 280,
        width: 280,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
    };
    const imageStyle = {
        width: "100%",
        height: "auto",
        objectFit: "cover",
        maxHeight: 350,
        display: "block",
    };
    const detailsStyle = {
        flex: "1 1 0%",
        minWidth: 0,
        paddingLeft: 24,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
    };
    const responsiveStyle = `
    @media (max-width: 700px) {
        .cv-card-flex {
            flex-direction: column !important;
        }
        .cv-card-img {
            width: 100% !important;
            max-width: 100% !important;
            max-height: 280px !important;
            border-radius: 0 !important;
        }
        .cv-card-img-container {
            width: 100% !important;
            max-width: 100% !important;
            margin-bottom: 20px;
        }
        .cv-card-details {
            padding: 0 !important;
        }
    }
    `;
    return (
        <>
        <style>{responsiveStyle}</style>
        <div
            className="cv-card-flex"
            style={containerStyle}
        >
            <div className="cv-card-img-container" style={imageContainerStyle}>
                {imgURL ? (
                    <img
                        className="cv-card-img"
                        src={imgURL}
                        alt={name}
                        style={imageStyle}
                    />
                ) : (
                    <div
                        className="cv-card-img"
                        style={{
                            ...imageStyle,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#aaa",
                            fontSize: 22,
                            background: "#f3f3f3",
                            minHeight: 120,
                        }}
                    >
                        No Image
                    </div>
                )}
            </div>
            <div className="cv-card-details" style={detailsStyle}>
                <div>
                    <h1 style={{ margin: 0, fontSize: 28, lineHeight: 1.2, color: "#222" }}>{name}</h1>
                    {/* Description */}
                    <section style={{ margin: "20px 0" }}>
                        <h2 style={{ margin: "0 0 8px", fontSize: 18, color: "#333" }}>
                            About
                        </h2>
                        <p style={{ margin: 0, color: "#222", whiteSpace: "pre-wrap" }}>
                            {description || "No description provided."}
                        </p>
                    </section>
                    {/* Socials */}
                    <section>
                        <h2 style={{ margin: "0 0 12px", fontSize: 18, color: "#333" }}>
                            Socials
                        </h2>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                flexWrap: "wrap",
                            }}
                        >
                            {youtubeHandle && (
                                <a
                                    href={`https://www.youtube.com/@${youtubeHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        textDecoration: "none",
                                        color: "#1f1f1f",
                                        padding: "6px 10px",
                                        borderRadius: 8,
                                        backgroundColor: "#f3f3f3",
                                    }}
                                >
                                    <img
                                        src="/icon-youtube.png"
                                        alt="YouTube"
                                        style={{ width: 20, height: 20 }}
                                    />
                                    <span>@{youtubeHandle}</span>
                                </a>
                            )}
                            {twitterHandle && (
                                <a
                                    href={`https://x.com/${twitterHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        textDecoration: "none",
                                        color: "#1f1f1f",
                                        padding: "6px 10px",
                                        borderRadius: 8,
                                        backgroundColor: "#f3f3f3",
                                    }}
                                >
                                    <img
                                        src="/icon-twitter.png"
                                        alt="Twitter"
                                        style={{ width: 20, height: 20 }}
                                    />
                                    <span>@{twitterHandle}</span>
                                </a>
                            )}
                            {instagramHandle && (
                                <a
                                    href={`https://www.instagram.com/${instagramHandle}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 8,
                                        textDecoration: "none",
                                        color: "#1f1f1f",
                                        padding: "6px 10px",
                                        borderRadius: 8,
                                        backgroundColor: "#f3f3f3",
                                    }}
                                >
                                    <img
                                        src="/icon-instagram.png"
                                        alt="Instagram"
                                        style={{ width: 20, height: 20 }}
                                    />
                                    <span>@{instagramHandle}</span>
                                </a>
                            )}
                        </div>
                    </section>
                </div>
                {/* Actions */}
                <div
                    style={{
                        marginTop: 32,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                    }}
                >
                    <Link
                        to="/"
                        style={{
                            color: "#4a90e2",
                            textDecoration: "none",
                        }}
                    >
                        ← Back
                    </Link>
                    <div style={{ display: "flex", gap: 12 }}>
                        <Link to={`/editCreator/${id}`}>
                            <img
                                src="/icon-edit.png"
                                alt="Edit"
                                style={{ width: 22, height: 22 }}
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default ViewCreator;