import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Helpdesk Mobile</Text>
			<Text style={styles.message}>
				Application mobile prête pour la suite du projet.
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 24,
		backgroundColor: '#ffffff',
	},
	title: {
		marginBottom: 8,
		color: '#172554',
		fontSize: 24,
		fontWeight: '700',
	},
	message: {
		color: '#475569',
		fontSize: 16,
		textAlign: 'center',
	},
});
