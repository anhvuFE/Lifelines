import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ContactFormData } from '@/types';

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactState {
  formData: ContactFormData;
  status: SubmissionStatus;
  errorMessage: string | null;
}

const initialState: ContactState = {
  formData: {
    name: '',
    email: '',
    phone: '',
    message: '',
  },
  status: 'idle',
  errorMessage: null,
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateFormField: (
      state,
      action: PayloadAction<{ field: keyof ContactFormData; value: string }>
    ) => {
      state.formData[action.payload.field] = action.payload.value;
    },
    setFormData: (state, action: PayloadAction<Partial<ContactFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setStatus: (state, action: PayloadAction<SubmissionStatus>) => {
      state.status = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.errorMessage = action.payload;
    },
    submitStart: (state) => {
      state.status = 'submitting';
      state.errorMessage = null;
    },
    submitSuccess: (state) => {
      state.status = 'success';
      state.errorMessage = null;
    },
    submitFailure: (state, action: PayloadAction<string>) => {
      state.status = 'error';
      state.errorMessage = action.payload;
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.status = 'idle';
      state.errorMessage = null;
    },
  },
});

export const {
  updateFormField,
  setFormData,
  setStatus,
  setError,
  submitStart,
  submitSuccess,
  submitFailure,
  resetForm,
} = contactSlice.actions;

export default contactSlice.reducer;
