import {useState, useEffect, useRef} from 'react'
import Tile from './Tile';
import ProjectModal from './ProjectModal'

const MONTHS = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];

// "Apr '25" / "Sept '24" -> sortable number (year * 12 + month)
const parseDate = (str) => {
    const match = /^([A-Za-z]+)\s*'(\d{2})$/.exec(str.trim());
    if (!match) return 0;
    const month = MONTHS.indexOf(match[1].slice(0, 3).toLowerCase());
    return (2000 + Number(match[2])) * 12 + Math.max(month, 0);
};

const firstLower = (list) => list[0]?.toLowerCase() || "";

// clickable dots showing where you are: one per page (desktop) or per project (phones)
const PageDots = ({ count, active, onSelect, label }) => (
    <div className='page-dots'>
        {Array.from({ length: count }, (_, i) => (
            <button
                key={i}
                className={`page-dot ${i === active ? 'active' : ''}`}
                onClick={() => onSelect(i)}
                aria-label={`Go to ${label} ${i + 1} of ${count}`}
                aria-current={i === active}
            />
        ))}
    </div>
);

// how each sort compares two projects in ascending order
const COMPARATORS = {
    date: (a, b) => parseDate(b.date) - parseDate(a.date), // most recent first
    lang: (a, b) => firstLower(a.languages).localeCompare(firstLower(b.languages)),
    frame: (a, b) => firstLower(a.frameworks).localeCompare(firstLower(b.frameworks)),
};


const Projects = () => {

    //keeps track of original sort order of projects
    const [originalProjects, setOriginalProjects] = useState([]);
    //currently sorted projects
    const [allProjects, setAllProjects] = useState([]);
    //offset in all projects
    const [projectNum, setProjectNum] = useState(0);
    //project selected for modal display
    const [selectedProject, setSelectedProject] = useState(null);

    // projects to show
    const [projectsPerPage, setProjectsPerPage] = useState(6);

    // currently sorting on, and whether that sort is reversed
    const [activeSort, setActiveSort] = useState("");
    const [reversed, setReversed] = useState(false);


    useEffect(() => {
    const updateProjectsPerPage = () => {
        const width = window.innerWidth;
        if (width < 600) setProjectsPerPage(1);
        else if (width < 900) setProjectsPerPage(2);
        else if (width < 1200) setProjectsPerPage(4);
        else setProjectsPerPage(6);
    };

    updateProjectsPerPage(); // run on mount
    window.addEventListener('resize', updateProjectsPerPage);

    return () => window.removeEventListener('resize', updateProjectsPerPage);
    }, []);

    useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/assets/documents/projects.json`)
        .then(res => res.json())
        .then(data => {
        setAllProjects(data);
        setOriginalProjects(data);
        setProjectNum(0);
        });
    }, []);

    // keep the offset on a page boundary when the page size changes (window resize)
    useEffect(() => {
        setProjectNum(n => Math.floor(n / projectsPerPage) * projectsPerPage);
    }, [projectsPerPage]);

    // the slice of the currently sorted projects that is displayed
    const currentProjects = allProjects.slice(projectNum, projectNum + projectsPerPage);

    const pageCount = Math.ceil(allProjects.length / projectsPerPage);
    const currentPage = Math.floor(projectNum / projectsPerPage);

    // phones get a swipeable row (next tile peeks in) instead of pages
    const isPhone = projectsPerPage === 1;
    const scrollerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = () => {
        const el = scrollerRef.current;
        const first = el?.firstElementChild;
        const second = first?.nextElementSibling;
        if (!first) return;
        const step = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
        setActiveIndex(Math.round(el.scrollLeft / step));
    };

    const scrollToIndex = (i) => {
        const el = scrollerRef.current;
        const child = el?.children[i];
        if (child) el.scrollTo({ left: child.offsetLeft - el.firstElementChild.offsetLeft, behavior: 'smooth' });
    };

    // a new sort starts the swipe row from the beginning
    useEffect(() => {
        scrollerRef.current?.scrollTo({ left: 0 });
        setActiveIndex(0);
    }, [allProjects]);


    const handleNextPage = () => {
        if ((projectNum + projectsPerPage) < allProjects.length){
             setProjectNum(projectNum + projectsPerPage);
        }
    }

    const handlePrevPage = () => {
        if (projectNum >= projectsPerPage)
        {
            setProjectNum(projectNum - projectsPerPage);
        }
    }

    // reset everything to default
    const resetSort = () => {
        setActiveSort("");
        setReversed(false);
        setAllProjects(originalProjects);
        setProjectNum(0);
    };

    // first click sorts, clicking the same sort again reverses it
    const sortBy = (key) => {
        const reverse = activeSort === key ? !reversed : false;
        const compare = COMPARATORS[key];
        const sorted = [...allProjects].sort((a, b) => reverse ? compare(b, a) : compare(a, b));
        setActiveSort(key);
        setReversed(reverse);
        setAllProjects(sorted);
        setProjectNum(0);
    };

    const sortButtonStyle = (key) => ({ fontWeight: activeSort === key ? "bold" : "normal" });


  return (
    <div className='projects'>
        <div className='projects-title'>
            <h3>Projects</h3>
        </div>
        <div className='grid-section'>
            <div className='sorting'>
                <span><b>Sort by: </b></span>
                <button onClick={() => sortBy("date")} style={sortButtonStyle("date")}>Date</button>
                <button onClick={() => sortBy("lang")} style={sortButtonStyle("lang")}>Language</button>
                <button onClick={() => sortBy("frame")} style={sortButtonStyle("frame")}>Technologies</button>
                <button onClick={resetSort}> Clear</button>
            </div>
            {isPhone ? (
                <>
                    <div className='projects-scroller' ref={scrollerRef} onScroll={handleScroll}>
                        {allProjects.map((project) => (
                            <Tile info={project} key={project.name} onClick={() => setSelectedProject(project)}/>
                        ))}
                    </div>
                    <div className='prev-next'>
                        <PageDots count={allProjects.length} active={activeIndex} onSelect={scrollToIndex} label="project"/>
                    </div>
                    <p className='swipe-hint'>swipe for more →</p>
                </>
            ) : (
                <>
                    <div className='projects-grid'>
                        {currentProjects.map((project) => (
                            <Tile info={project} key={project.name} onClick={() => setSelectedProject(project)}/>
                        ))}
                    </div>
                    <div className='prev-next'>
                        <button className='prev' style={{visibility : projectNum >= projectsPerPage ? "visible" : "hidden"}} onClick={handlePrevPage}><p>‹ prev</p></button>
                        <PageDots count={pageCount} active={currentPage} onSelect={(i) => setProjectNum(i * projectsPerPage)} label="page"/>
                        <button className='next' style={{visibility : (projectNum + projectsPerPage) < allProjects.length ? "visible" : "hidden"}} onClick={handleNextPage}><p>more projects ›</p></button>
                    </div>
                </>
            )}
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

export default Projects
