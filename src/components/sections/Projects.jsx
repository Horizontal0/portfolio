import Highlight from '../ui/Highlight.jsx';
import ProjectCard from '../ui/ProjectCard.jsx';

/**
 * Portfolio projects section displaying notebook entries or an empty placeholder.
 */
export function Projects({ projects }) {
	return (
		<section className="portfolio-section projects-section" id="projects">
			<div className="section-label">
				<span>03</span> PROJECT NOTEBOOK
			</div>
			<div className="section-heading">
				<h2>
					Things I&apos;ve <Highlight color="pink">made.</Highlight>
				</h2>
				<p>Selected projects, experiments, and works in progress.</p>
			</div>
			{projects.length ? (
				<div className="project-list">
					{projects.map((project, index) => (
						<ProjectCard
							key={project.name}
							project={project}
							index={index}
						/>
					))}
				</div>
			) : (
				<div className="project-placeholder">
					<span className="placeholder-star">✳</span>
					<h3>This page is waiting for your projects.</h3>
					<p>
						I haven’t found project descriptions or links in the repository yet. Add
						them to <code>src/data/projects.js</code> and they’ll appear here.
					</p>
					<span className="placeholder-rule" />
				</div>
			)}
		</section>
	);
}

export default Projects;
