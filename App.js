const data = React.createElement("div", { id: "parent" },
    [React.createElement("div", { id: "child1" },
        React.createElement("h1", { id: "head1" }, "God is always with me")
    ),
    React.createElement("div", { id: "child2" },
        React.createElement("h1", { id: "head2" }, "Today is my day!!")
    )
    ]
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(data);