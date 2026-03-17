const parent = React.createElement("div", { id: "parent" },
    [React.createElement("div", { id: "child1" },
        [React.createElement("h1", {}, "I'm from h1"),
        React.createElement("h2", {}, "I'm from h2")]), React.createElement("div", { id: "child2" },
            [React.createElement("h1", {}, "I'm from h1"),
            React.createElement("h2", {}, "I'm from h2")])]);


const root2 = ReactDOM.createRoot(document.getElementById("root"));


root2.render(parent);