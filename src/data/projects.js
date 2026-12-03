import ticTacToeStub from '../assets/images/tic-tac-toe-plus-stub.svg';

// Add verified projects here. Optional fields: category, technologies,
// description, caseStudy, github, demo, image, video, poster, alt, and caption.
// Put media files in `public/projects/` (referenced as `/projects/...`) or import
// them from `src/assets/images/`. No sample projects are prefilled.
const projects = [
	{
		name: 'Tic-Tac-Toe Plus',
		description:
			'Imagine tic tac toe but your 3rd oldest move gets deleted — how would you win?',
		technologies: ['Godot', 'GDScript'],
		github: 'https://github.com/Horizontal0/tic-tac-toe-plus',
		image: ticTacToeStub,
		alt: 'Notebook sketch stub of Tic-Tac-Toe Plus showing a 3 by 3 grid where the oldest X mark fades out',
		caption: 'Stub preview: placing a 4th mark deletes your oldest one',
	},
];

export default projects;
