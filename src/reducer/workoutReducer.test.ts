import workoutReducer from "./workoutReducer";
import { Workout, WorkoutState } from "../types/workoutTypes";

const workout: Workout = {
	id: 1,
	userId: 1,
	date: "2026-12-01",
	type: "strength",
	duration: 60,
	exercises: [
		{ id: 10, name: "Bench press", sets: 4, reps: 8, weight: 80 },
		{ id: 11, name: "Squat", sets: 5, reps: 5, weight: 120 },
	],
};

const otherWorkout: Workout = {
	id: 2,
	userId: 1,
	date: "2026-12-02",
	type: "cardio",
	duration: 30,
	exercises: [{ id: 20, name: "Running", sets: 1, reps: 1, weight: 0 }],
};

describe("workoutReducer", () => {
	test("ADD_WORKOUT adds the workout to the end of the list", () => {
		const state: WorkoutState = { workouts: [otherWorkout] };

		const result = workoutReducer(state, {
			type: "ADD_WORKOUT",
			payload: workout,
		});

		expect(result.workouts).toEqual([otherWorkout, workout]);
	});

	test("UPDATE_WORKOUT replaces only the workout with the same id", () => {
		const state: WorkoutState = { workouts: [workout, otherWorkout] };

		const result = workoutReducer(state, {
			type: "UPDATE_WORKOUT",
			payload: { ...workout, duration: 90 },
		});

		expect(result.workouts[0].duration).toBe(90);
		expect(result.workouts[1]).toEqual(otherWorkout);
	});

	test("UPDATE_WORKOUT does not change the original state", () => {
		const state: WorkoutState = { workouts: [workout, otherWorkout] };

		workoutReducer(state, {
			type: "UPDATE_WORKOUT",
			payload: { ...workout, duration: 90 },
		});

		expect(state.workouts[0].duration).toBe(60);
	});

	test("DELETE_WORKOUT removes only the workout with that id", () => {
		const state: WorkoutState = { workouts: [workout, otherWorkout] };

		const result = workoutReducer(state, {
			type: "DELETE_WORKOUT",
			payload: workout.id,
		});

		expect(result.workouts).toEqual([otherWorkout]);
	});

	test("DELETE_EXERCISE removes only that exercise from that workout", () => {
		const state: WorkoutState = { workouts: [workout, otherWorkout] };

		const result = workoutReducer(state, {
			type: "DELETE_EXERCISE",
			payload: { workoutId: 1, exerciseId: 10 },
		});

		expect(result.workouts).toHaveLength(2);
		expect(result.workouts[0].exercises).toHaveLength(1);
		expect(result.workouts[0].exercises[0].name).toBe("Squat");
		expect(result.workouts[1]).toEqual(otherWorkout);
	});
});
