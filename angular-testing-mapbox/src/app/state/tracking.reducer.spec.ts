import { trackingReducer, initialState } from './tracking.reducer';
import { trackTag } from './tracking.actions';

describe('trackingReducer', () => {
  it('debe devolver el estado inicial cuando la acción es desconocida', () => {
    const state = trackingReducer(undefined, { type: 'NO_ACCION' } as any);
    expect(state).toEqual(initialState);
  });

  it('debe incrementar el contador del tag', () => {
    const s1 = trackingReducer(initialState, trackTag({ tag: 'like' }));
    expect(s1.counts['like']).toBe(1);
    const prev = s1;
    const s2 = trackingReducer(s1, trackTag({ tag: 'like' }));
    expect(s2.counts['like']).toBe(2);
    expect(s2).not.toBe(prev); // inmutabilidad
    expect(s2.counts).not.toBe(prev.counts);
  });
});
