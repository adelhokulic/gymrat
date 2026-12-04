import { Workout } from "../types/workoutTypes";

export const getPersonalRecords = (workouts: Workout[]): [string, number][] => {
	const allExercises = workouts.flatMap((workout) => workout.exercises);
	const records = allExercises.reduce<Record<string, number>>(
		(records, exercise) => {
			const key = exercise.name.trim().toLowerCase();
			if (records[key] === undefined || exercise.weight > records[key]) {
				return { ...records, [key]: exercise.weight };
			}
			return records;
		},
		{},
	);

	return Object.entries(records).sort((a, b) => b[1] - a[1]);
};
