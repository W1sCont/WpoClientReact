import type { Project } from "../types/types";
import type { Action } from "../types/types"

export const polyOmniaReducer = (state: Project, action: Action): Project => {
    switch (action.type) {
        case "LOAD":
            return action.payload;
        // Categories
        case 'ADD_CATEGORY':
            return {
                ...state,
                Categories: [...state.Categories, action.payload],
            };
        case 'UPDATE_CATEGORY':
            return {
                ...state,
                Categories: state.Categories.map((c) =>
                    c.id === action.payload.id ? action.payload : c
                ),
            };
        case 'DELETE_CATEGORY':
            return {
                ...state,
                Categories: state.Categories.filter((c) => c.id !== action.payload),
            };
        // Users
        case 'ADD_USER':
            return {
                ...state,
                Users: [...state.Users, action.payload],
            };
        case 'UPDATE_USER':
            return {
                ...state,
                Users: state.Users.map((u) =>
                    u.id === action.payload.id ? action.payload : u
                ),
            };
        case 'DELETE_USER':
            return {
                ...state,
                Users: state.Users.filter((u) => u.id !== action.payload),
            };
        // Videos
        case 'ADD_VIDEO':
            return {
                ...state,
                Videos: [...state.Videos, action.payload],
            };
        case 'UPDATE_VIDEO':
            return {
                ...state,
                Videos: state.Videos.map((v) =>
                    v.id === action.payload.id ? action.payload : v
                ),
            };
        case 'DELETE_VIDEO':
            return {
                ...state,
                Videos: state.Videos.filter((v) => v.id !== action.payload),
            };
        default:
            return state;
    }
}