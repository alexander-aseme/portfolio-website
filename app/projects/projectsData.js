import { assets } from '@/assets/assets';
import { play } from '@/app/fonts';
import Image from 'next/image';
import ProjectMedia from '@/app/components/ProjectMedia';

export const projects = [
    {
        id: 0,
        slug: 'lookdev',
        title: 'Lookdev: Stylized Rendering Tool',
        summary: 'A look-development tool for stylized, non-photorealistic rendering in C++20 and OpenGL. Try it in the browser.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    Lookdev is a look-development tool for stylized, non-photorealistic rendering, written in C++20 and OpenGL.
                    Load any glTF model, place it with gizmos, and render it as a comic-book print with halftone dots, a pencil sketch, a noir ink drawing, a hologram, and more.
                    Every look is a preset of one layered shader, so new styles are data rather than code: they can be tweaked live, saved, undone, and compared side by side.
                    It runs natively and in the browser through WebAssembly, so you can try it right on this page!
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1200 / 750}
                caption={<>
                    Drag to orbit, right-drag to pan and scroll to zoom. Click inside the viewer to use the keyboard: <strong>1–9</strong> and <strong>0</strong> switch looks, <strong>C</strong> toggles split-screen, <strong>Space</strong> spins the turntable, and <strong>Tab</strong> switches to the reference shading.
                    You can also drop your own <strong>.glb</strong> model onto it.
                    <span className="block">Prefer more room? <a href="https://alexander-aseme.github.io/lookdev/" target="_blank" rel="noopener noreferrer" className="text-green-600 dark:text-green-500 underline hover:text-green-800 dark:hover:text-green-400">Open it in its own tab</a>.</span>
                </>}
            >
                <iframe
                    src="https://alexander-aseme.github.io/lookdev/"
                    title="Lookdev"
                    allow="fullscreen"
                ></iframe>
            </ProjectMedia>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    Instead of writing a separate shader for each look, every style is built from the same stack of layers: lighting snapped into hard color bands, an ink pattern (halftone dots, lines, crosshatching or ordered dithering) whose coverage follows the light, hard specular and rim highlights, fresnel glow, and a post pass for outlines and print effects.
                    A style is just the parameters of those layers, which is how material systems in engines like Unreal and Unity work.
                    That makes styles easy to author for an artist, and it gives the tool undo/redo, versioned JSON save files and side-by-side comparison almost for free.
                </p>
                <p className={`${play.className} mb-4`}>
                    The scene is drawn into multisampled offscreen targets holding color, view-space normals and depth, which are resolved for a post-processing pass.
                    Ink outlines come from a Roberts cross over linear depth and normals, using relative depth differences so lines keep the same weight at any distance, and they can be offset to imitate misregistered printing.
                    The same pass adds red/blue color shift towards the edges, paper grain, scanlines and vignette.
                </p>
                <p className={`${play.className} mb-4`}>
                    The hardest part of a halftone look is keeping the dots from swimming over a moving model.
                    Patterns can live in screen space, in object space, or in an anchored space positioned at the model&apos;s projected center and scaled by its projected size, which keeps dots locked to the model while you pan and zoom without stretching them over curved surfaces.
                    All patterns are antialiased with screen-space derivatives so they stay crisp at any scale.
                </p>

                <div className="mt-8">
                    <Image src={assets.lookdev_styles} alt="The ten built-in looks rendered on the same model" className="w-full shadow-lg" />
                    <p className={`${play.className} text-sm text-center text-gray-500 dark:text-gray-400 mt-2`}>The ten built-in looks, all presets of the same shader.</p>
                </div>

                <div className="mt-8">
                    <Image src={assets.lookdev_compare} alt="Split-screen comparison of two looks" className="w-full max-w-[900px] mx-auto shadow-lg" />
                    <p className={`${play.className} text-sm text-center text-gray-500 dark:text-gray-400 mt-2`}>Split-screen comparison: Graphite against Noir.</p>
                </div>

                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Ten built-in looks, every layer editable live in an ImGui panel</li>
                            <li>Halftone dots, lines, crosshatching and Bayer dithering in screen, anchored or object space</li>
                            <li>Depth and normal edge-detected outlines with misregistration offset</li>
                            <li>Physically based (GGX) and Blinn-Phong reference shading for comparison</li>
                            <li>glTF 2.0 / GLB loading with textures, plus drag-and-drop</li>
                            <li>Move, rotate and scale gizmos with an orbit camera</li>
                            <li>Split-screen comparison between any two looks</li>
                            <li>Undo/redo and versioned JSON style files, covered by unit tests</li>
                            <li>Turntable with stepped 12 fps rotation for a hand-animated feel</li>
                            <li>Shader hot reload that keeps the last working shader on errors</li>
                            <li>Cross-platform builds, tests and web deployment on GitHub Actions</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>Type:</strong> Rendering / Tools</li>
                            <li><strong>Rendering API:</strong> OpenGL 3.3 / WebGL 2</li>
                            <li><strong>Language:</strong> C++20 and GLSL</li>
                            <li><strong>Libraries:</strong> GLFW, Dear ImGui, ImGuizmo, cgltf, glm, nlohmann/json</li>
                            <li><strong>Build:</strong> CMake, Emscripten (WebAssembly)</li>
                            <li><strong>Special Skills:</strong> non-photorealistic rendering, post-processing, tools and UI design, cross-platform rendering</li>
                            <li><strong>Source:</strong> <a href="https://github.com/alexander-aseme/lookdev" target="_blank" rel="noopener noreferrer" className="text-green-600 dark:text-green-500 underline hover:text-green-800 dark:hover:text-green-400">github.com/alexander-aseme/lookdev</a></li>
                        </ul>
                    </section>
                </div>

            </div>
        ),
        previewImage: assets.lookdev_preview,
        link: '/projects/lookdev',
    },
    {
        id: 1,
        slug: 'chess-engine',
        title: 'Chess Engine',
        summary: 'A chess game and engine written from scratch in C++20 with a custom OpenGL renderer. Play it in the browser.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This is a chess game and engine written from scratch in C++20, with a custom OpenGL renderer built on GLFW.
                    It enforces every rule of chess (castling, en passant, promotion, repetition and insufficient-material draws) and includes a computer opponent at four strengths, chess clocks, match scoring, and sound effects.
                    The same code runs natively on macOS, Linux, and Windows, and in the browser through WebAssembly.
                    You can play it right on this page!
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1040 / 760}
                caption={<>
                    Pick an opponent and time control from the menu, then drag or click pieces to move.
                    Click inside the board to use the keyboard: <strong>←/→</strong> step through moves, <strong>F</strong> flips the board, <strong>N</strong> starts the next game, and <strong>Esc</strong> opens the menu.
                    <span className="block">Prefer more room? <a href="https://alexander-aseme.github.io/chess-engine/" target="_blank" rel="noopener noreferrer" className="text-green-600 dark:text-green-500 underline hover:text-green-800 dark:hover:text-green-400">Open it in its own tab</a>.</span>
                </>}
            >
                <iframe
                    src="https://alexander-aseme.github.io/chess-engine/"
                    title="Chess Engine"
                    allow="fullscreen"
                ></iframe>
            </ProjectMedia>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    The project is split into two parts: a pure C++ engine library with no graphics dependencies, and a GUI layer on top of it.
                    The engine uses a mailbox board representation with FEN parsing and fully legal move generation, verified against standard perft node counts up to depth 6.
                    Keeping it separate from the GUI meant the rules and search could be tested headlessly.
                </p>
                <p className={`${play.className} mb-4`}>
                    The computer opponent uses negamax with alpha-beta pruning, iterative deepening, and a quiescence search so it doesn&apos;t stop calculating in the middle of an exchange.
                    Moves are ordered by the previous iteration&apos;s best move, MVV-LVA captures, and killer moves, and positions are cached in a transposition table keyed by Zobrist hashes.
                    The evaluation combines material with piece-square tables, blending the king&apos;s tables between middlegame and endgame by game phase.
                    Weaker difficulty levels add evaluation noise, disable quiescence, and occasionally pick deliberately worse moves so they play more like a human beginner.
                </p>
                <p className={`${play.className} mb-4`}>
                    The renderer batches quads into a single vertex buffer per texture and sticks to the subset shared by OpenGL 3.3 core and OpenGL ES 3.0, so the exact same rendering code runs on the desktop and in WebGL 2.
                    The browser version is compiled with Emscripten, which provides GLFW on top of the canvas and Web Audio for sound.
                    Since the browser build has no threads, the engine is also compiled as a separate WebAssembly module that runs in a Web Worker, so the board stays responsive while the computer thinks.
                </p>

                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Fully legal move generation, passing every standard perft test</li>
                            <li>Computer opponent at four strengths, playing White, Black, or a random colour</li>
                            <li>Alpha-beta search with iterative deepening, quiescence, and move ordering</li>
                            <li>Transposition table with Zobrist hashing</li>
                            <li>Drag-and-drop or click-to-move, promotion picker, and board flipping</li>
                            <li>Clickable move list with undo/redo through the game</li>
                            <li>Chess clocks, match scoring, and draw detection</li>
                            <li>Batched 2D OpenGL renderer with HiDPI support and custom font rendering</li>
                            <li>Cross-platform builds and tests on GitHub Actions</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>Genre:</strong> Board Game</li>
                            <li><strong>Engine:</strong> Custom (GLFW + OpenGL 3.3 / WebGL 2)</li>
                            <li><strong>Language:</strong> C++20 and GLSL</li>
                            <li><strong>Build:</strong> CMake, Emscripten (WebAssembly)</li>
                            <li><strong>Version Control:</strong> Git</li>
                            <li><strong>Special Skills:</strong> game tree search, engine testing with perft, cross-platform rendering, WebAssembly</li>
                        </ul>
                    </section>
                </div>

            </div>
        ),
        previewImage: assets.chess_engine_preview,
        link: '/projects/chess-engine',
    },
    {
        id: 2,
        slug: 'game-engine',
        title: 'Simplified Game Engine',
        summary: 'A simple 3D game engine built in C++ with Direct3D 11.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                Over the course of the semester, this project involved building a simple 3D game engine in C++ using Direct3D 11. 
                The engine supports textured 3D objects, z-buffering, real-time lighting, animations, models, collision detection, and post-processing effects like bloom. 
                Each lab built incrementally upon the previous one—starting with triangle rendering and culminating in environment interaction and effects rendering. 
                Multiple shader programs were implemented in HLSL, including mesh shaders, normal mapping, and lighting models.
                </p>
            </div>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    The engine was developed through eleven cumulative lab assignments as part of a college course. 
                    Each module layered new functionality over a rendering framework, ranging from basic vertex processing to skinned animation, lighting pipelines, and post-processing effects. 
                    A custom math library was developed for transformations, and an SIMD-optimized version was written separately. 
                    The final lab integrated bloom using additive blending and Gaussian blur across downsampled framebuffers. 
                    Collision detection was implemented with AABBs, and a multithreaded job system allowed asynchronous processing of tasks like culling and animation.
                </p>
        
                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Textured 3D mesh rendering with per-object material parameters</li>
                            <li>Depth-based visibility using z-buffering</li>
                            <li>Real-time Phong lighting (ambient, directional, specular)</li>
                            <li>Hierarchical animation system with skinning support</li>
                            <li>Tangent-space normal mapping</li>
                            <li>Collision detection with bounding boxes and raycasting</li>
                            <li>Post-processing bloom effect using Gaussian blur</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>Rendering API:</strong> Direct3D 11</li>
                            <li><strong>Language:</strong> C++</li>
                            <li><strong>Special Skills:</strong> SIMD, writing shaders in HLSL, parallel programming</li>
                        </ul>
                    </section>
                </div>
        
            </div>
        ),
        previewImage: assets.game_engine_preview,
        link: '/projects/game-engine',
    },
    {
        id: 3,
        slug: 'ray-tracing',
        title: 'Simple Ray Tracing',
        summary: 'A CPU ray tracer with Phong shading and shadows.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This is a basic CPU ray tracer capable of rendering 3D scenes composed of triangles and spheres with lighting and shadows.
                    The ray tracer supports Phong shading, interpolated vertex normals, per-light visibility via shadow rays, and global ambient lighting.
                    It renders still images at 640×480 resolution using a camera with a fixed field of view.
                    The entire pipeline was implemented on the CPU without shaders or OpenGL rendering logic, apart from final image display.
                    This project demonstrated core principles of ray casting, geometric intersection, and physically based lighting models.
                </p>
            </div>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    The ray tracer was built in C++, using a custom pipeline to simulate realistic lighting. 
                    Rays were traced backward from each pixel to compute intersections with spheres and triangles, where lighting was evaluated using the Phong reflection model.
                    Vertex attributes such as normals and material properties were interpolated using barycentric coordinates, allowing for smooth shading on triangles. 
                    Shadow rays were used to compute per-light occlusion. 
                </p>
                <p className={`${play.className} mb-4`}>
                    Output scenes were defined in plain-text description files, and results were written directly to screen or JPEG images.
                </p>
        
                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Full CPU ray tracing with no GPU rendering</li>
                            <li>Triangle and sphere intersection</li>
                            <li>Per-light Phong shading with smooth interpolation</li>
                            <li>Shadow ray casting for hard shadows</li>
                            <li>Configurable global ambient lighting</li>
                            <li>Scene loading from custom .scene files</li>
                            <li>640×480 image output with optional JPEG saving</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>Language:</strong> C++</li>
                            <li><strong>Special Skills:</strong> ray-surface intersection math, ray tracing, barycentric interpolation</li>
                        </ul>
                    </section>
                </div>
        
                {/* Extra Credit Features Section */}
                <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                    Extra Credit Features
                </h3>
                <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                    <li>Recursive reflections with depth control</li>
                    <li>Randomized supersampling for anti-aliasing</li>
                    <li>Soft shadows via multi-sample area light simulation</li>
                </ul>

                {/* Gallery Section */}
                <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                    Gallery
                </h3>
                <div className="flex flex-col md:grid md:grid-cols-2 gap-4 mt-8">
                    <div className="relative group">
                        <Image
                        src={assets.image_005}
                        alt="Test Scene 1"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        // If your Tailwind config doesn't support grayscale-[0.4], just use group-hover:grayscale
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Test Scene 1 - anti-aliasing, soft shadows, recursive reflection
                        </span>
                        </div>
                    </div>
                    <div className="relative group">
                        <Image
                        src={assets.image_000}
                        alt="Test Scene 2"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Test Scene 2 - anti-aliasing, soft shadows, recursive reflection
                        </span>
                        </div>
                    </div>
                    <div className="relative group">
                        <Image
                        src={assets.image_001}
                        alt="Snow Scene"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Snow Scene - anti-aliasing, soft shadows, recursive reflection
                        </span>
                        </div>
                    </div>
                    <div className="relative group">
                        <Image
                        src={assets.image_002}
                        alt="Spheres Scene"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Spheres Scene - anti-aliasing, recursive reflection
                        </span>
                        </div>
                    </div>
                    <div className="relative group">
                        <Image
                        src={assets.image_003}
                        alt="Toy Scene"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Toy Scene - basic functionality
                        </span>
                        </div>
                    </div>
                    <div className="relative group">
                        <Image
                        src={assets.image_004}
                        alt="Table Scene"
                        width={600}
                        height={400}
                        className="shadow-lg transition duration-300 w-full group-hover:grayscale group-hover:grayscale-[0.4]"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-75 flex items-center justify-center transition duration-400">
                        <span className={`${play.className} text-white text-lg font-semibold text-center px-2`}>
                            Table Scene - basic functionality
                        </span>
                        </div>
                    </div>
                </div>
            </div>
        ),
        previewImage: assets.raytracing_preview,
        link: '/projects/ray-tracing',
    },
    {
        id: 4,
        slug: 'rollercoaster-simulation',
        title: 'Rollercoaster Simulation',
        summary: 'A first-person 3D roller coaster built with Catmull-Rom splines and OpenGL.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This is a 3D roller coaster simulation using Catmull-Rom splines and shader-based OpenGL rendering. 
                    The track is defined by a sequence of control points loaded from external spline files, and a camera smoothly animates along it in a first-person view.
                    The roller coaster rail is rendered as a geometric mesh using triangle strips  and shaded with a Phong lighting shader. 
                    Simultaneously, the scene includes a textured ground plane rendered with a second shader, demonstrating multi-shader rendering in a single OpenGL scene.
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1280 / 720}
            >
                <video
                    src="/videos/rollercoaster.mp4"
                    controls
                    preload="metadata"
                    aria-label="Rollercoaster Simulation demo"
                ></video>
            </ProjectMedia>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    A Catmull-Rom spline defined the track&apos;s geometry, while the ride camera moved along it with correct orientation using tangent, normal, and binormal vectors. 
                    The rail geometry was rendered using triangle strips and a ground plane was rendered undeneath the rollercoaster.
                </p>
        
                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Spline-based rail track using Catmull-Rom interpolation</li>
                            <li>First-person ride camera with tangent-aligned orientation</li>
                            <li>Triangle-strip mesh generation of roller coaster rail</li>
                            <li>Dual shader programs for lighting (Phong) and textured ground</li>
                            <li>Phong shading with directional light on rail geometry</li>
                            <li>Textured terrain and animated ride experience</li>
                            <li>Animation output via frame-by-frame screenshots</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>API:</strong> OpenGL 3.2 Core Profile</li>
                            <li><strong>Language:</strong> C++ and GLSL</li>
                            <li><strong>Special Skills:</strong> Spline math, writing shaders in HLSL, animation (by moving camera)</li>
                        </ul>
                    </section>
                </div>
        
                {/* Extra Credit Features Section */}
                <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                    Extra Credit Features
                </h3>
                <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6 mb-4`}>
                    <li><strong>Element Arrays and triangle Strip Rendering:</strong> Building on the heighfiled project, I already had these implemented, though indexing the rails with triangle strips proved very difficult.</li>
                    <li><strong>T-Shaped Rail Cross-Section:</strong> Initially rendered as just a rectangle, I further added a T-shaped cross-section to the rail geometry.</li>
                    <li><strong>Double rails:</strong> Initially rendered as a single rail underneath the camera, I further created two parallel rails below the camera on either side.</li>
                    <li><strong>Heightfield Renderer:</strong> I reused the heightfield renderer from the previous project to render the ground plane.</li>
                    <li><strong>Colorfield-based Ground Shading:</strong> I used a colorfield to shade the ground plane in the vertex shader.</li>
                </ul>

            </div>
        ),
        previewImage: assets.rollercoaster_preview,
        link: '/projects/rollercoaster-simulation',
    },
    {
        id: 5,
        slug: 'heightfield-rendering',
        title: 'Rendering Heightfields',
        summary: 'An interactive OpenGL renderer that turns grayscale images into 3D terrain.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This project implements a heightfield renderer using OpenGL and GLSL shaders. 
                    A grayscale JPEG image is interpreted as terrain elevation data and rendered in various geometric modes, mainly points, wireframes, and solid triangles. 
                    The user can rotate, scale, and translate the terrain interactively, and toggle between rendering modes using keyboard input. 
                </p>
                <p className={`${play.className} mb-4`}>
                    In addition to standard rendering, a custom vertex shader provides a smoothing mode that averages each vertex with its neighbors and applies a height-based exponentiation and rescaling. 
                    The user can control these smoothing parameters in real time with key bindings. 
                    Vertex positions and their neighbors are passed in as vertex attributes using separate VBOs.
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1280 / 720}
            >
                <video
                    src="/videos/heightfields.mp4"
                    controls
                    preload="metadata"
                    aria-label="Rendering Heightfields demo"
                ></video>
            </ProjectMedia>
        ),
        details: (
            <div className="text-lg text-gray-700 dark:text-gray-300">
                {/* Main Text Section */}
                <p className={`${play.className} mb-4`}>
                    To visualize heightmaps, I first parsed grayscale JPEGs into terrain meshes using varying primitive types. Each rendering mode—points, wireframes, triangles—was assigned to a keypress and implemented with distinct VAOs and VBOs to adhere to core profile restrictions. I created additional VBOs to pass in neighbor vertex positions as attributes for use in the smoothing shader mode.
                </p>
                <p className={`${play.className} mb-4`}>
                    The smoothing shader included uniforms for scale and exponent, which users could modify live. 
                    The scale parameter linearly scales the height of the terrain, while the exponent parameter determines the degree applied to the height value (which also affects the final color).
                </p>
        
                <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                    <section>
                        {/* Key Features Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Key Features
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li>Interactive terrain navigation (rotate, scale, translate via mouse input)</li>
                            <li>Supports four render modes: points, wireframe, triangles, and smooth-shaded triangles</li>
                            <li>Vertex neighbor smoothing logic implemented in vertex shader</li>
                            <li>Screenshot-based animation capture system</li>
                        </ul>
                    </section>
                    <section>
                        {/* Technical Details Section */}
                        <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                            Technical Details
                        </h3>
                        <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                            <li><strong>API:</strong> OpenGL 3.2 Core Profile</li>
                            <li><strong>Language:</strong> C++ and GLSL</li>
                            <li><strong>Special Skills:</strong> VBO/VAO management, writing shaders in HLSL</li>
                        </ul>
                    </section>
                </div>

                {/* Extra Credit Features Section */}
                <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                    Extra Credit Features
                </h3>
                <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6 mb-4`}>
                    <li><strong>Element Arrays:</strong> I used indexed rendering to avoid vertex duplication and reduce memory footprint, particularly for large meshes.</li>
                    <li><strong>Triangle Strip Rendering:</strong> For triangle mode, I used GL_TRIANGLE_STRIP wherever feasible to further reduce redundant geometry.</li>
                    <li><strong>Jet Colormap Mode:</strong> Added an alternate shader-based colormap for height visualization.</li>
                    <li><strong>Wireframe Overlay:</strong> Implemented a combined mode that draws wireframes over solid triangles.</li>
                </ul>

            </div>
        ),
        previewImage: assets.heightfield_preview,
        link: '/projects/heightfield-rendering',
    },
    {
        id: 6,
        slug: 'portal-clone',
        title: 'Portal Clone',
        summary: 'A C++ and OpenGL recreation of core Portal mechanics, including recursive portal rendering.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This was a solo C++ project built over four labs for a game programming course. 
                    Implemented in a custom engine using SDL and OpenGL, the game replicates core mechanics from Portal, including recursive portal rendering, energy pellet puzzles, turret AI, and a VO system with subtitles. 
                    It features first-person movement, physics-based platforming, portal teleportation, and environment interaction via raycasting and collision detection. 
                </p>
                <p className={`${play.className} mb-4`}>
                    Implementing quaternion-based portal orientation, player teleportation with forward vector transforms, and dynamic portal view matrices required a strong grasp of linear algebra and careful debugging of edge cases. 
                    While it followed the specs, executing every system offered valuable hands-on experience with real-time rendering and gameplay programming.
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={2048 / 1590}
            >
                <Image src={assets.portal_clone_image} alt="Portal Clone" sizes="100vw" />
            </ProjectMedia>
        ),
        details: (
            <div className="relative">
                {/* Text Section */}
                <div className="text-lg text-gray-700 dark:text-gray-300">
                    <p className={`${play.className} mb-4`}>
                    The game featured first-person navigation with gravity, platforming, and 3D collision handling. 
                    Players could place blue and orange portals on valid surfaces using raycasting and segment casts, enabling teleportation of both the player and interactable objects. 
                    Quaternion transforms ensured proper orientation and velocity transfer through portals, maintaining a seamless experience.
                    </p>
                    <p className={`${play.className} mb-4`}>
                    Recursive portal rendering was achieved by transforming the player&apos;s camera through the portal&apos;s matrix and rendering the view from that perspective.
                    Energy pellet mechanics included timed launchers, catchers, and doors that unlocked when a pellet was caught in the corresponding catccher. 
                    Turrets were stateful AI actors capable of detecting, targeting, and damaging the player using laser beams via raycasting.
                    </p>
                    <p className={`${play.className} mb-4`}>
                        Audio and UI systems included distance-based volume fall-off, an HUD with voiceover subtitles, and directional damage indicators. 
                        VO triggers loaded sequences of audio lines with associated subtitles, optionally opening doors or loading new levels after playback. 
                    </p>
        
                    <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                        <section>
                            {/* Key Features Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Key Features
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li>First-person movement, gravity, and physics-based jumping</li>
                                <li>Blue/orange portal placement using raycasting and segment casts</li>
                                <li>Recursive portal rendering with dynamic camera clipping</li>
                                <li>Portal teleportation preserving forward vector and velocity</li>
                                <li>Energy pellet puzzles with launchers, catchers, and doors</li>
                                <li>Turret AI with search, track, fire, fall, and shutdown states</li>
                                <li>Volume falloff audio system tied to actor distance</li>
                                <li>Voiceover triggers with sequential audio and subtitles</li>
                                <li>HUD damage indicators and player death VO taunts</li>
                                <li>Deterministic input replay system for speedruns/debugging</li>
                            </ul>
                        </section>
                        <section>
                            {/* Technical Details Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Technical Details
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li><strong>Genre:</strong> Puzzle Platformer (First-Person)</li>
                                <li><strong>Engine:</strong> Custom (SDL + OpenGL)</li>
                                <li><strong>Language:</strong> C++</li>
                                <li><strong>Version Control:</strong> Git</li>
                            </ul>
                        </section>
                    </div>

                </div>
            </div>
        ),
        previewImage: assets.portal_clone_preview,
        link: '/projects/portal-clone',
    },
    {
        id: 7,
        slug: 'draw-the-way',
        title: 'Draw The Way',
        summary: 'A 2D Unity puzzle-platformer where you draw platforms, mirrors and portals to reach the goal.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    Draw the Way is a 2D puzzle-platformer developed in Unity over four sprints by a two-person team. 
                    Players can draw directly on the screen to create physical objects like platforms, laser-reflecting mirrors, and portals to reach the goal. 
                    Set in a sketchbook world, the game doesn&apos;t take itself too seriously — and that&apos;s part of the charm. 
                    The aesthetic is playful and players are free to draw whatever they like, often leading to funny situations. 
                    The game features three main levels, each with a finish line goal, and all drawings persist unless the level is restarted. 
                    (Though, they may be displayed after beating the game.) 
                    The game is complete and available on itch.io.
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1728 / 1080}
            >
                <video
                    src="/videos/draw-the-way.mp4"
                    controls
                    preload="metadata"
                    aria-label="Draw The Way trailer"
                ></video>
            </ProjectMedia>
        ),
        details: (
            <div>
                {/* Text Section */}
                <div className="text-lg text-gray-700 dark:text-gray-300">
                    {/* Write-up, with the itch.io link on the right (or underneath on smaller windows) */}
                    <div className="grid gap-x-10 gap-y-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                        <div>
                            <p className={`${play.className} mb-4`}>
                                This was a two-person project developed in Unity across four sprints. 
                                It was my first time working with Unity and learning C#, and I was responsible for building the core gameplay systems, including the drawing mechanic, object instantiation, and game logic. 
                                I implemented all the physics-based interactions from scratch, such as drawing gameobjects, collider generation, laser reflection based on surface normals, and bi-directional portals with velocity preservation.
                            </p>
                            <p className={`${play.className} mb-4`}>
                                The idea behind the game was to combined our shared interests in puzzles and drawing/creativity. 
                                The design embraced a whimsical tone with a sketchbook visual style. 
                                Players could draw freely on the screen, and the game would convert their strokes into physical game objects — whether they were platforms, mirrors, or linked portals. 
                                These drawings persisted throughout each level run, encouraging creativity, improvisation, and sometimes chaotic problem-solving.
                            </p>
                            <p className={`${play.className} mb-4`}>
                                The game was selected for showcase at the USC 2025 Games Expo and remains available to play on itch.io.
                            </p>
                        </div>
                        <div>
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500`}>
                                Play The Game!
                            </h3>
                            <iframe
                                src="https://itch.io/embed/3178874"
                                height="167"
                                title="Silly Masterpiece by clwangUSC"
                                className="block w-full max-w-[552px] mx-auto border-0 shadow-lg"
                            ></iframe>
                        </div>
                    </div>
        
                    <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                        <section>
                            {/* Key Features Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Key Features
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li>Freeform drawing system with real-time physics (using procedural edge collider and line renderer generation)</li>
                                <li>Player-placed mirrors that reflect laser beams at accurate angles using raycasting</li>
                                <li>Teleportation portals with preserved momentum using quaternions</li>
                                <li>Three main levels, each with a target</li>
                            </ul>
                        </section>
                        <section>
                            {/* Technical Details Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Technical Details
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li><strong>Genre:</strong> Puzzle, Platformer</li>
                                <li><strong>Game Engine:</strong> Unity</li>
                                <li><strong>Language:</strong> C#</li>
                                <li><strong>Version Control:</strong> Perforce</li>
                                <li><strong>Special Skills:</strong></li>
                                <ul className="list-disc list-outside pl-6">
                                    <li>Designating tasks and working with a burndown chart</li>
                                    <li>Technical presentation</li>
                                    <li>Gathering and incorporating playtestest data</li>
                                </ul>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
        ),
        previewImage: assets.draw_the_way_preview,
        link: '/projects/draw-the-way',
    },
    {
        id: 8,
        slug: 'egyptian-ratscrew',
        title: 'Egyptian Ratscrew',
        summary: 'A fast-paced online multiplayer card game built in Java with libGDX.',
        description: (
            <div>
                <p className={`${play.className} mb-4`}>
                    This was an online multiplayer card game built in Java using the libGDX framework.
                    It was developed over the course of six weeks by a seven-person team for a software engineering class. 
                    The game replicates the fast-paced mechanics of the real-life card game. 
                    It was hosted on a live server for a time but has since been taken down post-submission.
                </p>
            </div>
        ),
        media: (
            <ProjectMedia
                ratio={1374 / 720}
            >
                <video
                    src="/videos/egyptian-ratscrew.mp4"
                    controls
                    preload="metadata"
                    aria-label="Egyptian Ratscrew demo"
                ></video>
            </ProjectMedia>
        ),
        details: (
            <div>
                {/* Image Section */}
                <div className="w-full lg:w-[calc(100%/1.75)] lg:float-right lg:ml-6 mb-4">
                    <Image
                    src={assets.egyptian_ratscrew_image}
                    alt='Egyptian Ratscrew'
                    width={400}
                    height={400}
                    className="w-full shadow-lg"
                    />
                </div>
                {/* Text Section */}
                <div className="text-lg text-gray-700 dark:text-gray-300">
                    <p className={`${play.className} mb-4`}>
                        Egyptian Ratscrew is a fast-paced online multiplayer card game developed using Java and libGDX that replicates the chaotic, reflex-based rules of the real-world game, including simultaneous slaps and face card battles. Players join networked lobbies and compete to be the last with cards remaining, slapping in real time when valid patterns appear.
                    </p>
                    <p className={`${play.className} mb-4`}>
                        As the main gameplay programmer, I implemented most of the core logic and all client-side features on top of a teammate&apos;s networking infrastructure. I handled the full turn and slap state machine, designed an event-driven UI using libGDX&apos;s scene2d system, and enforced all game rules with strict input validation and rollback-safe transitions. This was my first-ever game project, and learning both Java and libGDX from scratch gave me a crash course in real-time multiplayer systems, rendering frameworks, and clean game architecture. The experience also helped kickstart my broader interest in game development.
                    </p>
        
                    <div className="clear-both grid gap-x-12 lg:grid-cols-2">
                        <section>
                            {/* Key Features Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Key Features
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li>Real-time networked multiplayer for up to 4 players</li>
                                <li>Full rule implementation: face card mechanics, slapping logic, player elimination</li>
                                <li>Clean turn system with shared stack management and client/server sync</li>
                                <li>Responsive UI that updates dynamically with game state</li>
                                <li>Input validation system to prevent illegal moves</li>
                                <li>GitHub for version control and collaborative workflow</li>
                            </ul>
                        </section>
                        <section>
                            {/* Technical Details Section */}
                            <h3 className={`${play.className} text-xl font-bold mb-4 underline underline-offset-8 decoration-green-500 mt-10`}>
                                Technical Details
                            </h3>
                            <ul className={`${play.className} text-lg mt-4 list-disc list-outside pl-6`}>
                                <li><strong>Genre:</strong> Card Game</li>
                                <li><strong>Framework:</strong> libGDX</li>
                                <li><strong>Language:</strong> Java</li>
                                <li><strong>Version Control:</strong> Git</li>
                                <li><strong>Special Skills:</strong> Real-time multiplayer logic, client/server architecture, UI with scene2d</li>
                            </ul>
                        </section>
                    </div>

                </div>
            </div>
        ),
        previewImage: assets.egyptian_ratscrew_preview,
        link: '/projects/egyptian-ratscrew',
    }
  ];