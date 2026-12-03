import { useEffect, useRef, useState } from 'react';

function getPrefersReducedMotion() {
	if (typeof window === 'undefined' || !window.matchMedia) return false;
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Renders a taped notebook clipping for a project screenshot or looping video.
 */
function ProjectMedia({ project }) {
	const videoRef = useRef(null);
	const [reducedMotion, setReducedMotion] = useState(getPrefersReducedMotion);
	const [isPlaying, setIsPlaying] = useState(() => !getPrefersReducedMotion());

	const posterSrc = project.poster || project.image || undefined;
	const altText = project.alt || `${project.name} preview`;
	const hasVideo = Boolean(project.video);

	useEffect(() => {
		if (typeof window === 'undefined' || !window.matchMedia) return undefined;
		const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onChange = (event) => {
			setReducedMotion(event.matches);
			if (event.matches && videoRef.current) {
				videoRef.current.pause();
				setIsPlaying(false);
			}
		};
		mediaQuery.addEventListener('change', onChange);
		return () => mediaQuery.removeEventListener('change', onChange);
	}, []);

	function handleVideoToggle() {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) {
			video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
		} else {
			video.pause();
			setIsPlaying(false);
		}
	}

	return (
		<figure className="project-media-frame project-media-feature">
			<div className="project-media-viewport">
				{hasVideo ? (
					<>
						<video
							ref={videoRef}
							className="project-media-asset"
							src={project.video}
							poster={posterSrc}
							autoPlay={!reducedMotion}
							loop
							muted
							playsInline
							aria-label={altText}
							onPlay={() => setIsPlaying(true)}
							onPause={() => setIsPlaying(false)}
						/>
						<button
							type="button"
							className="project-media-toggle"
							onClick={handleVideoToggle}
							aria-label={isPlaying ? `Pause ${project.name} video` : `Play ${project.name} video`}
						>
							{isPlaying ? 'Pause ❚❚' : 'Play ▶'}
						</button>
					</>
				) : (
					<img
						className="project-media-asset"
						src={posterSrc}
						alt={altText}
						loading="lazy"
					/>
				)}
			</div>
			{project.caption && (
				<figcaption className="project-media-caption">{project.caption}</figcaption>
			)}
		</figure>
	);
}

/**
 * Single notebook entry for a portfolio project with visible media and notes.
 */
export function ProjectCard({ project, index }) {
	const hasMedia = Boolean(project.video || project.image || project.poster);

	return (
		<article className={`project-entry ${hasMedia ? 'has-media' : ''}`.trim()}>
			<span className="project-count">{String(index + 1).padStart(2, '0')}</span>
			<div className="project-summary">
				<h3>{project.name}</h3>
				<p>{project.description}</p>
				{project.technologies?.length > 0 && (
					<span className="project-tech">{project.technologies.join(' · ')}</span>
				)}
			</div>
			<div className="case-study">
				{hasMedia && <ProjectMedia project={project} />}
				<div className="case-study-notes">
					<h4>Project notes</h4>
					<p>
						{project.caseStudy ||
							'Project notes can be added here: motivation, goals, process, challenges, result, and lessons learned.'}
					</p>
					<div className="case-study-links">
						{project.github && (
							<a href={project.github} target="_blank" rel="noreferrer">
								Repository ↗
							</a>
						)}
						{project.demo && (
							<a href={project.demo} target="_blank" rel="noreferrer">
								Live demo ↗
							</a>
						)}
					</div>
				</div>
			</div>
		</article>
	);
}

export default ProjectCard;
