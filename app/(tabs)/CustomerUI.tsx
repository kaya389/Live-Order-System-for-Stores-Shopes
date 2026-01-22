import { StyleSheet, View, Text, Image, TouchableOpacity } from 'react-native';

export function CustomerUI(){
    return(
        <>
         <View>
            <Text style={styles.title}>What would you like?..</Text>
         </View>
        </>
    );
}

const styles = StyleSheet.create({
  presentContainer: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    display: 'flex',
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 50
  },
  image: {
    height: 250,
    width: 250,
  },
  header: {
    flex: 1
  },
  bottom: {
    flex: 1,
    display: 'flex',
    alignItems: 'flex-end',
    fontSize: 100
  },
  container: {
    flex: 1,
    overflow: 'hidden',

  }
});
