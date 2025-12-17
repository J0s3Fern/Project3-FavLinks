import React, { useState } from "react";

function Form(props) {
    const [name, setName] = useState("");
    const [url, setUrl] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !url.trim()) return;
        props.addLink({ name: name.trim(), URL: url.trim() });
        setName("");
        setUrl("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="LinkName">Link Name:</label>
            <input
                type="text"
                id="LinkName"
                name="LinkName"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />
            <br />
            <label htmlFor="LinkURL">Link URL:</label>
            <input
                type="text"
                id="LinkURL"
                name="LinkURL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
            />
            <br />
            <br />
            <input type="submit" value="submit" />
        </form>
    );
}

export default Form;