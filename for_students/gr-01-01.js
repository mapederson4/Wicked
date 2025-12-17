/*jshint esversion: 6 */
// @ts-check

import { GrWorld } from "../libs/CS559-Framework/GrWorld.js";
import { WorldUI } from "../libs/CS559-Framework/WorldUI.js";
import { main2 } from "./student_main.js";

// Make the world
let world = new GrWorld({
    width: 800,
    height: 600,
    groundplanesize: 20
});

// Add objects to the world
main2(world);

// Build and run the UI
world.ui = new WorldUI(world);
world.go();