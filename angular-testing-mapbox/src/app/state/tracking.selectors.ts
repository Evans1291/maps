import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TrackingState } from './tracking.reducer';

export const selectTracking = createFeatureSelector<{ tracking: TrackingState }, TrackingState>('tracking');
export const selectCounts = createSelector(selectTracking, s => s.counts);
