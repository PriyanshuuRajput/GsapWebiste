import React, { useState } from 'react';

export default function Project() {
    const [count, setCount] = useState(0);

    return (
        <div className="project">
            <h1>My Project</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}