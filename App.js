import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList, Image, Modal, ScrollView } from 'react-native';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [posts, setPosts] = useState([
    { id: '1', user: 'Ali Ahmed', text: 'Social Connect ka pehla post! 😎', likes: 12, comments: ['Great post!', 'Awesome!'], time: '2 mins ago' },
    { id: '2', user: 'Zainab Khan', text: 'React Native short deadlines mein seekhna bht mushkil hai, par namumkin nahi! 💻', likes: 24, comments: ['Good luck!'], time: '1 hour ago' }
  ]);
  const [newPostText, setNewPostText] = useState('');
  const [activeCommentPost, setActiveCommentPost] = useState(null);
  const [commentText, setCommentText] = useState('');

  const handleLogin = () => {
    if (email && password) setCurrentScreen('FEED');
    else alert('Please fill in all fields!');
  };

  const handleLike = (id) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleAddComment = () => {
    if (!commentText) return;
    setPosts(posts.map(p => p.id === activeCommentPost.id ? { ...p, comments: [...p.comments, commentText] } : p));
    setCommentText('');
    setActiveCommentPost(null);
  };

  const handleCreatePost = () => {
    if (!newPostText) return;
    const newPost = {
      id: Date.now().toString(),
      user: 'Mahnoor Saleem',
      text: newPostText,
      likes: 0,
      comments: [],
      time: 'Just now'
    };
    setPosts([newPost, ...posts]);
    setNewPostText('');
  };

  if (currentScreen === 'LOGIN') {
    return (
      <View style={styles.container}>
        <Text style={styles.logo}>Social Connect</Text>
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#aaa" value={email} onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#aaa" secureTextEntry value={password} onChangeText={setPassword} />
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (currentScreen === 'FEED') {
    return (
      <View style={styles.feedContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Social Connect</Text>
          <TouchableOpacity onPress={() => setCurrentScreen('PROFILE')}>
            <Text style={styles.navLink}>Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.createPostBox}>
          <TextInput style={styles.postInput} placeholder="What's on your mind?" placeholderTextColor="#aaa" value={newPostText} onChangeText={setNewPostText} />
          <TouchableOpacity style={styles.postBtn} onPress={handleCreatePost}>
            <Text style={styles.postBtnText}>Post</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.postCard}>
              <Text style={styles.postUser}>{item.user} <Text style={styles.time}>• {item.time}</Text></Text>
              <Text style={styles.postText}>{item.text}</Text>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => handleLike(item.id)}>
                  <Text style={styles.actionText}>❤️ {item.likes} Likes</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setActiveCommentPost(item)}>
                  <Text style={styles.actionText}>💬 {item.comments.length} Comments</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />

        {activeCommentPost && (
          <Modal animationType="slide" transparent={true}>
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Comments</Text>
                <ScrollView>
                  {activeCommentPost.comments.map((c, i) => (
                    <Text key={i} style={styles.commentItem}>{c}</Text>
                  ))}
                </ScrollView>
                <TextInput style={styles.input} placeholder="Write a comment..." placeholderTextColor="#aaa" value={commentText} onChangeText={setCommentText} />
                <View style={styles.modalBtns}>
                  <TouchableOpacity style={styles.postBtn} onPress={handleAddComment}><Text style={styles.postBtnText}>Add</Text></TouchableOpacity>
                  <TouchableOpacity style={[styles.postBtn, {backgroundColor: 'red'}]} onPress={() => setActiveCommentPost(null)}><Text style={styles.postBtnText}>Close</Text></TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}
      </View>
    );
  }

  if (currentScreen === 'PROFILE') {
    return (
      <View style={styles.container}>
        <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.avatar} />
        <Text style={styles.profileName}>Mahnoor Saleem</Text>
        <Text style={styles.profileBio}>CS & IT Student | Frontend Developer</Text>
        
        <TouchableOpacity style={[styles.button, {marginTop: 20}]} onPress={() => setCurrentScreen('FEED')}>
          <Text style={styles.btnText}>Back to Feed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, {backgroundColor: '#333', marginTop: 10}]} onPress={() => setCurrentScreen('LOGIN')}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', alignItems: 'center', padding: 20 },
  feedContainer: { flex: 1, backgroundColor: '#121212', paddingTop: 50 },
  logo: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 40 },
  input: { width: '100%', padding: 15, backgroundColor: '#1e1e1e', color: '#fff', borderRadius: 8, marginBottom: 15 },
  button: { width: '100%', padding: 15, backgroundColor: '#1e90ff', borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 15, borderBottomWidth: 1, borderColor: '#333' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  navLink: { color: '#1e90ff', fontSize: 16 },
  createPostBox: { padding: 15, flexDirection: 'row', borderBottomWidth: 1, borderColor: '#333' },
  postInput: { flex: 1, color: '#fff', backgroundColor: '#1e1e1e', padding: 10, borderRadius: 8, marginRight: 10 },
  postBtn: { backgroundColor: '#1e90ff', padding: 10, borderRadius: 8, justifyContent: 'center' },
  postBtnText: { color: '#fff', fontWeight: 'bold' },
  postCard: { backgroundColor: '#1e1e1e', padding: 15, marginVertical: 8, marginHorizontal: 15, borderRadius: 8 },
  postUser: { color: '#fff', fontWeight: 'bold', marginBottom: 5 },
  time: { color: '#aaa', fontSize: 12, fontWeight: 'normal' },
  postText: { color: '#ddd', fontSize: 15, marginBottom: 10 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
  actionText: { color: '#1e90ff' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  profileName: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  profileBio: { color: '#aaa', fontSize: 14, marginTop: 5 },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.7)', padding: 20 },
  modalContent: { backgroundColor: '#1e1e1e', padding: 20, borderRadius: 10 },
  modalTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  commentItem: { color: '#ddd', paddingVertical: 5, borderBottomWidth: 1, borderColor: '#333' },
  modalBtns: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }
});
