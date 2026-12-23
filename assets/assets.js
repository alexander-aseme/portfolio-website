import temp_photo from './temp-photo.png';
import about_photo from './about-photo.jpg';
import github_icon from './github-icon.png';
import linkedin_icon from './linkedin-icon.png';
import egyptian_ratscrew_preview from './egyptian-ratscrew-preview.png';
import draw_the_way_preview from './draw-the-way-preview.png';
import portal_clone_preview from './portal-clone-preview.png';
import heightfield_preview from './heightfield-preview.png';
import rollercoaster_preview from './rollercoaster-preview.png';
import raytracing_preview from './raytracing-preview.png';
import game_engine_preview from './game-engine-preview.png';
import chess_engine_preview from './chess-engine-preview.png';
import lookdev_preview from './lookdev-preview.png';
import lookdev_styles from './lookdev-styles.png';
import lookdev_compare from './lookdev-compare.png';
import egyptian_ratscrew_image from './egyptian-ratscrew-image.png';
import portal_clone_image from './portal-clone-image.png';
import image_000 from './000.png';
import image_001 from './001.png';
import image_002 from './002.png';
import image_003 from './003.png';
import image_004 from './004.png';
import image_005 from './005.png';

export const assets = {
    temp_photo,
    about_photo,
    github_icon,
    linkedin_icon,
    egyptian_ratscrew_preview,
    draw_the_way_preview,
    portal_clone_preview,
    heightfield_preview,
    rollercoaster_preview,
    raytracing_preview,
    game_engine_preview,
    chess_engine_preview,
    lookdev_preview,
    lookdev_styles,
    lookdev_compare,
    egyptian_ratscrew_image,
    portal_clone_image,
    image_000,
    image_001,
    image_002,
    image_003,
    image_004,
    image_005,
};

export const workData = [
    {
        title: 'Frontend project',
        description: 'Web Design',
        bgImage: '/work-1.png',
    },
    {
        title: 'Geo based app',
        description: 'Mobile App',
        bgImage: '/work-2.png',
    },
    {
        title: 'Photography site',
        description: 'Web Design',
        bgImage: '/work-3.png',
    },
    {
        title: 'UI/UX designing',
        description: 'UI/UX Design',
        bgImage: '/work-4.png',
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Web design', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
    { icon: assets.graphics_icon, title: 'Graphics design', description: 'Creative design solutions to enhance visual communication...', link: '' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript React Js, Next Js' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Tech in Computer Science' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];