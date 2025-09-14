import 'package:firebase_core/firebase_core.dart' show FirebaseOptions;
import 'package:flutter/foundation.dart' show kIsWeb, defaultTargetPlatform, TargetPlatform;

class DefaultFirebaseOptions {
  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      return web;
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return android;
      case TargetPlatform.iOS:
        return ios;
      default:
        throw UnsupportedError(
          'DefaultFirebaseOptions are not supported for this platform.',
        );
    }
  }

  static const FirebaseOptions android = FirebaseOptions(
    apiKey: 'AIzaSyCD3n05zyAptUWDAo1-yHwDj67AYV3mLQY',
    appId: '1:966905114638:android:8f3d7cbd6bbe3bcbfc8c5f',
    messagingSenderId: '966905114638',
    projectId: 'green-compass-sih',
    storageBucket: 'green-compass-sih.appspot.com',
  );

  static const FirebaseOptions ios = FirebaseOptions(
    apiKey: 'AIzaSyASZPVufUZo0xp828N7bwNHbQ3DjZ1iY0o',
    appId: '1:966905114638:ios:96122812085eb2a9fc8c5f',
    messagingSenderId: '966905114638',
    projectId: 'green-compass-sih',
    storageBucket: 'green-compass-sih.appspot.com', // Using the standard format
    iosBundleId: 'com.example.greenCompassApp',
  );
  static const FirebaseOptions web = FirebaseOptions(
    apiKey: 'AIzaSyBIzZ05vYe04vj26LeJQ2Fr4j3N2Exw8',
    appId: '1:966905114638:web:0c73b4c36fa3bfc8fc8c5f',
    messagingSenderId: '966905114638',
    projectId: 'green-compass-sih',
    authDomain: 'green-compass-sih.firebaseapp.com',
    storageBucket: 'green-compass-sih.appspot.com',
  );
}
