import MyRichEditor from '@/components/my-rich-editor';
import { useState } from 'react';
import {
  Button,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function Index() {
  const [show, setShow] = useState(false);

  return (
    <>
      <View style={styles.container}>
        <Button
          title="Open Custom Drawer"
          onPress={() => setShow(true)}
        ></Button>
      </View>
      {show ? (
        <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
          <View style={styles.drawer}>
            <View style={styles.header}>
              <Text>My Rich Editor</Text>
              <Button title="Close" onPress={() => setShow(false)}></Button>
            </View>
            <View style={styles.editor}>
              <MyRichEditor
                dom={{
                  overScrollMode: "never",
                  scrollEnabled: false,
                }}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  drawer: {
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  editor: {
    height: 300,
    width: '100%',
  },
});
