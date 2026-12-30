// Colours in the world are raw sRGB values: turn three's colour management off
// before any THREE.Color is created.
import * as THREE from 'three';

THREE.ColorManagement.enabled = false;
