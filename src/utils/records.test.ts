import { getPersonalRecords } from "./records";
import { Exercise, Workout } from "../types/workoutTypes";

const makeWorkout = (id: number, exercises: Exercise[]): Workout => ({
	id,
	userId: 1,
	date: "2026-12-01",
	type: "strength",
	duration: 60,
	exercises,
});

describe("getPersonalRecords", () => {
	test("returns an empty list when there are no workouts", () => {
		expect(getPersonalRecords([])).toEqual([]);
	});

	test("keeps the heaviest weight for each exercise across workouts", () => {
		const workouts = [
			makeWorkout(1, [{ id: 1, name: "Squat", sets: 5, reps: 5, weight: 100 }]),
			makeWorkout(2, [{ id: 2, name: "Squat", sets: 5, reps: 5, weight: 120 }]),
			makeWorkout(3, [{ id: 3, name: "Squat", sets: 5, reps: 5, weight: 90 }]),
		];

		expect(getPersonalRecords(workouts)).toEqual([["squat", 120]]);
	});

	test("sorts records from the heaviest to the lightest", () => {
		const workouts = [
			makeWorkout(1, [
				{ id: 1, name: "Bench press", sets: 4, reps: 8, weight: 80 },
				{ id: 2, name: "Deadlift", sets: 3, reps: 5, weight: 140 },
				{ id: 3, name: "Squat", sets: 5, reps: 5, weight: 120 },
			]),
		];

		expect(getPersonalRecords(workouts)).toEqual([
			["deadlift", 140],
			["squat", 120],
			["bench press", 80],
		]);
	});

	test("treats names with different case and spaces as the same exercise", () => {
		const workouts = [
			makeWorkout(1, [
				{ id: 1, name: "Bench press", sets: 4, reps: 8, weight: 80 },
				{ id: 2, name: "  bench PRESS ", sets: 4, reps: 8, weight: 85 },
			]),
		];

		expect(getPersonalRecords(workouts)).toEqual([["bench press", 85]]);
	});

	test("includes exercises with 0 kg", () => {
		const workouts = [
			makeWorkout(1, [
				{ id: 1, name: "Pull-up", sets: 3, reps: 10, weight: 0 },
			]),
		];

		expect(getPersonalRecords(workouts)).toEqual([["pull-up", 0]]);
	});
});
