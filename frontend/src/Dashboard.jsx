import React, { useEffect, useState } from "react";

function Dashboard() {

    const [project, setProject] = useState("");
    const [status, setStatus] = useState("");
    const [date, setDate] = useState("");

    const [projects, setProjects] = useState([]);

    useEffect(() => {

        const savedProjects =
            localStorage.getItem("projects");

        if (savedProjects) {

            setProjects(JSON.parse(savedProjects));
        }

    }, []);


    const addProject = () => {

        if (
            project === ""
            ||
            status === ""
            ||
            date === ""
        ) {

            alert("Fill all fields");

            return;
        }

        const newData = {

            projectName: project,
            projectStatus: status,
            projectDate: date

        };

        const oldProjects = [...projects];

        oldProjects.push(newData);

        setProjects(oldProjects);


        // localStorage save
        localStorage.setItem(
            "projects",
            JSON.stringify(oldProjects)
        );

        setProject("");
        setStatus("");
        setDate("");
    };


    return (

        <div className="container">

            <div className="box">

                <h1>Dashboard</h1>

                <input
                    type="text"
                    placeholder="Enter Project"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                />

                <br />
                <br />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >

                    <option value="">
                        Select Status
                    </option>

                    <option>
                        In Progress
                    </option>

                    <option>
                        Completed
                    </option>

                </select>

                <br />
                <br />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <br />
                <br />

                <button onClick={addProject}>
                    Add Project
                </button>

                <hr />

                <h2>Projects</h2>

                {
                    projects.map((item, index) => (

                        <div
                            className="project-card"
                            key={index}
                        >

                            <h3>
                                {item.projectName}
                            </h3>

                            <p>
                                Status : {item.projectStatus}
                            </p>

                            <p>
                                Due Date : {item.projectDate}
                            </p>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Dashboard;