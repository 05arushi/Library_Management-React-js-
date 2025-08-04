import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isAuthenticated: false,
    userProfile:{
        role:null,
        id:0,
        course_id:null,
        position:null,
        photo:null
    },
    token:null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setIsAuthenticated:(state,action) => {
            state.isAuthenticated = action.payload;
        },
        setUser: (state,action) =>{
            state.userProfile = action.payload;
        },
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setLogout:(state) =>{
            state.isAuthenticated = false;
            state.userProfile = {
                role: null,
                id: 0,
                course_id: null,
                position: null,
                photo:null,
            };
            state.token = null;
        }
    },
});

export const {setIsAuthenticated,setUser,setToken,setLogout} = 
authSlice.actions;

export default authSlice.reducer;