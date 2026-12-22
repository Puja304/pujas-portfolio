import { useState, useEffect } from 'react'
import ProjectModal from './ProjectModal'

const Experience = () => {
    const [roles, setRoles] = useState([]);
    const [projects, setProjects] = useState([]);
    // project opened from a role's "view in projects" button
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        const base = `${process.env.PUBLIC_URL}/assets/documents`;
        fetch(`${base}/experience.json`).then(res => res.json()).then(setRoles);
        fetch(`${base}/projects.json`).then(res => res.json()).then(setProjects);
    }, []);

    const findProject = (name) => projects.find(p => p.name === name);

    return (
        <div className='experience-section'>
            <div className='experience-title'>
                Experience
            </div>
            <div className='experience-grid'>
                {roles.map((role) => {
                    const project = role.project && findProject(role.project);
                    return (
                        <div className='exp-window' key={role.role + role.org}>
                            <div className='title-bar'>
                                <span className='exp-org'>{role.org}</span>
                                <div className="buttons">
                                    <button className="btn" tabIndex={-1} aria-hidden="true">–</button>
                                    <button className="btn" tabIndex={-1} aria-hidden="true">☐</button>
                                    <button className="btn" tabIndex={-1} aria-hidden="true">✕</button>
                                </div>
                            </div>
                            <div className='exp-body'>
                                <p className='exp-role'>{role.role}</p>
                                <p className='exp-meta'>{role.dates} · {role.location}</p>
                                <ul>
                                    {role.points.map((point) => <li key={point}>{point}</li>)}
                                </ul>
                                {project && (
                                    <button className='exp-link' onClick={() => setSelectedProject(project)}>
                                        view in projects →
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
            {selectedProject && (
                <ProjectModal
                    {...selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </div>
    )
}

export default Experience
