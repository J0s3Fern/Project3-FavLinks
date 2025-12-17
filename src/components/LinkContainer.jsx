import React, { useState } from "react";
import Table from "./Table";
import Form from "./Form";

function LinkContainer() {
    const [links, setLinks] = useState([
        { name: "Example", URL: "https://example.com" }
    ]);

    const addLink = (link) => {
        setLinks(prev => [...prev, link]);
    };

    const removeLink = (index) => {
        setLinks(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <div>
            <h1>My favorite links</h1>
            <p>Add a new link with a name and URL to the table!</p>
            <Table links={links} removeLink={removeLink} />

            <h1>Add new</h1>
            <Form addLink={addLink} />
        </div>
    );
}

export default LinkContainer;