import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

const Home = () => {
    const totalPresent = history.filter(item => item.status === "Present").length;
    const totalAbsent = history.filter(item => item.status === "Absent").length;
    
    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <View>
                <Text style={styles.course}>{item.course}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>
            
            <View style={styles.statusContainer}>
                <MaterialIcons 
                    name={item.status === "Present" ? "check-circle" : "cancel"}
                    size={20}
                    color={item.status === "Present" ? "green" : "red"}
                />
            </View>

            <Text style={
                item.status === "Present"
                    ? styles.present
                    : styles.absent
            }
            >
                {item.status}
            </Text>
        </View>
    );
    return (
        <SafeAreaView style={StyleSheet.container}>
            <ScrollView contentContainerStyle={styles.content}>
            <Text style={StyleSheet.title}>Attendance App mamad</Text>

            <View style={styles.card}>
                <View>
                    <MaterialIcons name="person" size={40} color="#555"/>
                </View>

                <View>
                <Text style={styles.name}>Muhammad Hafizh Ramadhan</Text>
                <Text>NIM : 0920240032</Text>
                <Text>Class : TRPL - 2B</Text>
                </View>
            </View>

            <View style={styles.classCard}>
                <Text style={styles.subtitle}>Today's Class</Text>
                <Text>Mobile Programming</Text>
                <Text>08:00 - 10:00</Text>
                <Text>Lab 3</Text>

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>CHECK IN</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.classCard}>
                <Text style={styles.subtitle}>Upcoming Class</Text>
                <View style={styles.upcomingInfo}>
                    <Text style={styles.courseName}>Database System</Text>
                    <Text>13:00 - 15:00</Text>
                    <Text>Lab 3</Text>
                </View>
            </View>

            <View style={styles.summaryCard}>
                <Text style={styles.subtitle}>Attendance summary</Text>
                <View style={styles.summaryRow}>
                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryLabel}>Present</Text>
                        <Text style={[styles.summaryValue, { color: "green"}]}>{totalPresent}</Text>
                    </View>
                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryLabel}>Absent</Text>
                        <Text style={[styles.summaryValue, { color: "red"}]}>{totalAbsent}</Text>
                    </View>
                </View>
            </View>
                <Text style={styles.subtitle}>Attendance History</Text>
                    <FlatList 
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    scrollEnabled={false}
                    />

            </ScrollView>
        </SafeAreaView>
    );
};

const history = [
    { id: "1", course: "Mobile Programming", date: "2026-03-01", status: "Present"},
    { id: "2", course: "Database System", date: "2026-03-02", status: "Present"},
    { id: "3", course: "Operating System", date: "2026-03-03", status: "Absent"},
    { id: "4", course: "Computer Network", date: "2026-03-04", status: "Present"},
    { id: "5", course: "AI", date: "2026-03-05", status: "Present"},
    { id: "6", course: "Indonesia Language", date: "2026-03-06", status: "Absent"},
    { id: "7", course: "Cloud Computing", date: "2026-03-07", status: "Present"},
    { id: "8", course: "Machine Learning", date: "2027-03-08", status: "Present"},
    { id: "9", course: "MPSI", date: "2026-03-09", status: "Present"},
    { id: "10", course: "DataBase", date: "2026-03-10", status: "Absent"},
    { id: "11", course: "Database Continue", date: "2026-03-11", status: "Present"},
    { id: "12", course: "Manajemen Business Process", date: "2026-03-12", status: "Present"},
    { id: "13", course: "Statistika basic", date: "2026-03-13", status: "Present"},
    { id: "14", course: "Cyber Security", date: "2026-03-14", status: "Present"},
    { id: "15", course: "Web Development", date: "2026-03-15", status: "Present"},
    { id: "16", course: "UI/UX Design", date: "2026-03-16", status: "Absent"},
    { id: "17", course: "Software Engineering", date: "2026-03-17", status: "Present"},
    { id: "18", course: "Discrete Mathematics", date: "2026-03-18", status: "Present"},
    { id: "19", course: "English for IT", date: "2026-03-19", status: "Present"},
    { id: "20", course: "Big Data", date: "2026-03-20", status: "Absent"},
];

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#F5F5F5"
    },

    title: {
        fontsize: 24,
        fontweight: "bold"
    },

    card: {
        flexDirection: "row",
        backgroundColor: "white",
        padding : 15,
        borderRadius: 10,
        marginBottom: 20
    },

    icon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 15
    },

    name: {
        fontSize: 18,
        fontweight: "bold"
    },

    classCard: {
        backgroundColor: "white",
        padding: 15, 
        borderRadius: 10,
        marginBottom: 20
    },

    subtitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10
    },

    button: {
        marginTop: 10,
        backgroundColor: "#007AFF",
        padding: 10,
        borderRadius: 8,
        alignItems: "center"
    },

    buttonText: {
        color: "white"
    }, 

    content: {
        padding: 20,
        paddingBottom: 40
    }, 

    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        marginbottom: 8
    },

    course: {
        fontsize: 16
    },

    date: {
        fontsize: 12,
        color: "gray"
    },

    present: {
        color: "green",
        fontweeight: "bold"
    },

    absent: {
        color: "red",
        fontweight: "bold"
    },

    summaryCard: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        elevation: 2
    },

    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 5
    },

    summaryBox: {
        alignItems: "center"
    },

    summaryLabel: {
        fontSize: 14,
        color: "gray",
        marginBottom: 5
    },

    summaryValue: {
        fontSize: 22,
        fontWeight: "bold"
    },

    courseName: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333"
    },
});