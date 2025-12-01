import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const Chat = ({ socket, username, room }) => {
    const [currentMessage, setCurrentMessage] = useState("");
    const [messageList, setMessageList] = useState([]);

    const sendMessage = async () => {
        if (currentMessage !== "") {
            const messageData = {
                room: room,
                author: username,
                message: currentMessage,
                time:
                    new Date(Date.now()).getHours() +
                    ":" +
                    new Date(Date.now()).getMinutes(),
            };

            await socket.emit("send_message", messageData);
            setMessageList((list) => [...list, messageData]);
            setCurrentMessage("");
        }
    };

    useEffect(() => {
        socket.on("receive_message", (data) => {
            setMessageList((list) => [...list, data]);
        });
    }, [socket]);

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
        >
            <View style={styles.chatWindow}>
                {/* Chat Header */}
                <View style={styles.chatHeader}>
                    <Text style={styles.headerText}>Live Chat</Text>
                </View>

                {/* Chat Body */}
                <ScrollView style={styles.chatBody} contentContainerStyle={styles.chatBodyContent}>
                    {messageList.map((messageContent, index) => {
                        const isYou = username === messageContent.author;
                        return (
                            <View
                                key={index}
                                style={[
                                    styles.message,
                                    isYou ? styles.messageYou : styles.messageOther,
                                ]}
                            >
                                <View style={styles.messageContainer}>
                                    <View style={styles.messageContent}>
                                        <Text style={styles.messageText}>{messageContent.message}</Text>
                                    </View>
                                    <View style={styles.messageMeta}>
                                        <Text style={styles.timeText}>{messageContent.time}</Text>
                                        <Text style={styles.authorText}>{messageContent.author}</Text>
                                    </View>
                                </View>
                            </View>
                        );
                    })}
                </ScrollView>

                {/* Chat Footer */}
                <View style={styles.chatFooter}>
                    <TextInput
                        style={styles.input}
                        value={currentMessage}
                        placeholder="Hey..."
                        onChangeText={setCurrentMessage}
                        onSubmitEditing={sendMessage}
                        returnKeyType="send"
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                        <Text style={styles.sendButtonText}>▶</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    chatWindow: {
        flex: 1,
        backgroundColor: "#fff",
    },
    chatHeader: {
        backgroundColor: "#263238",
        padding: 15,
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    headerText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    chatBody: {
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    chatBodyContent: {
        padding: 10,
    },
    message: {
        marginVertical: 5,
        maxWidth: "80%",
    },
    messageYou: {
        alignSelf: "flex-end",
    },
    messageOther: {
        alignSelf: "flex-start",
    },
    messageContainer: {
        backgroundColor: "#fff",
        borderRadius: 10,
        padding: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    messageContent: {
        marginBottom: 5,
    },
    messageText: {
        fontSize: 15,
        color: "#333",
    },
    messageMeta: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 5,
    },
    timeText: {
        fontSize: 11,
        color: "#888",
    },
    authorText: {
        fontSize: 11,
        color: "#888",
        fontWeight: "600",
    },
    chatFooter: {
        flexDirection: "row",
        padding: 10,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#ddd",
        alignItems: "center",
    },
    input: {
        flex: 1,
        backgroundColor: "#f0f0f0",
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 10,
        fontSize: 15,
        marginRight: 10,
    },
    sendButton: {
        backgroundColor: "#263238",
        width: 45,
        height: 45,
        borderRadius: 22.5,
        justifyContent: "center",
        alignItems: "center",
    },
    sendButtonText: {
        color: "#fff",
        fontSize: 18,
    },
});

export default Chat;