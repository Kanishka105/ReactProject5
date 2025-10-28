import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../utils/apiGeocoding";
function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

export const fetchAddress=createAsyncThunk("user/fetchAdress",async function fetchAddress() {
  
  const positionObj = await getPosition();
  const position = {
    latitude: positionObj.coords.latitude,
    longitude: positionObj.coords.longitude,
  };

 
  const addressObj = await getAddress(position);
  const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

  
  return { position, address };
});

const initialState = {
  username: "",
  status:"idle",
  position:{},
  address:"",
  error:"",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateName(state, action) {
       
      state.username = action.payload;
    }
  },
  
  extraReducers: (builder) =>
    builder
      .addCase(fetchAddress.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.position=action.payload.position;
        state.status = 'idle';
        state.address = action.payload.address;
      })
      .addCase(fetchAddress.rejected, (state) => {
        state.status = 'error';
        state.error = "There is a problem in getting your address. Make sure to fill the field!";
      }),
});

export const { updateName } = userSlice.actions;
export default userSlice.reducer; 
