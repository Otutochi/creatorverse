import React from "react";
import { Link } from "react-router-dom";

const Card = ({ id, name, description, imgURL, youtubeHandle, twitterHandle, instagramHandle }) => {

    return (
        <div 
            style={{
                position: "relative",
                backgroundImage: `url(${imgURL})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "200px",
                width: "300px",
                overflow: "hidden",
                borderRadius: "8px",
                padding: "16px",
                margin: "16px auto",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                color: "#ffffff"
            }}
        >
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    zIndex: 0
                }}
            />
            <div style={{ position: "relative", zIndex: 1, textAlign: "left" }}>
                <h2 style={{ color: "#cccccc", marginBottom: "8px" }}>{name}</h2>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                        {youtubeHandle && (
                            <a
                                href={`https://www.youtube.com/@${youtubeHandle}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img src="/icon-youtube.png" alt="YouTube" style={{ width: "24px", height: "24px" }} />
                            </a>
                        )}
                        {twitterHandle && (
                            <a
                                href={`https://x.com/${twitterHandle}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img src="/icon-twitter.png" alt="Twitter" style={{ width: "24px", height: "24px" }} />
                            </a>
                        )}
                        {instagramHandle && (
                            <a
                                href={`https://www.instagram.com/${instagramHandle}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img src="/icon-instagram.png" alt="Instagram" style={{ width: "24px", height: "24px" }} />
                            </a>
                        )}
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <Link to={`/viewCreator/${id}`}>
                            <img src="/icon-info.png" alt="View" style={{ width: "20px", height: "20px" }} />
                        </Link>
                        <Link to={`/editCreator/${id}`}>
                            <img src="/icon-edit.png" alt="Edit" style={{ width: "20px", height: "20px" }} />
                        </Link>
                    </div>
                </div>
                <p style={{ color: "white" }}>{description}</p>
            </div>
        </div>
    )
}

export default Card;