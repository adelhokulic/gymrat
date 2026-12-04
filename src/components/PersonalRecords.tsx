import { useWorkout } from "../context/WorkoutContext";
import { getPersonalRecords } from "../utils/records";

const PersonalRecords = () => {
	const { workouts } = useWorkout();
	const sortedRecords = getPersonalRecords(workouts);

	if (sortedRecords.length === 0) {
		return (
			<section className="bento-card records-card fade-in fade-in-delay-3">
				<p className="bento-label">Personal records</p>
				<p className="text-body-secondary mb-0">
					Add a workout to see your records.
				</p>
			</section>
		);
	}

	return (
		<section className="bento-card records-card fade-in fade-in-delay-3">
			<p className="bento-label">Personal records</p>

			<ol className="records-list">
				{sortedRecords.map(([name, weight], index) => {
					return (
						<li key={name} className="record">
							<span className="record-rank">{index + 1}</span>
							<span className="record-name">{name}</span>
							<span className="record-weight">
								{weight}
								<span className="record-unit">kg</span>
							</span>
						</li>
					);
				})}
			</ol>
		</section>
	);
};

export default PersonalRecords;
