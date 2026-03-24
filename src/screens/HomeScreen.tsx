import { Feather } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { LayoutAnimation, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ActionButton } from '../components/ActionButton';
import { BottomActionBar } from '../components/BottomActionBar';
import { ConfigSheet } from '../components/ConfigSheet';
import { TranscriptPanel } from '../components/TranscriptPanel';
import {
  inputOptions,
  languageOptions,
  liveTranscript,
  modelOptions,
  speakerOptions,
  transcriptBySource,
  type PrototypeMode,
  type TranscriptSource,
} from '../data/mockData';
import { colors, spacing, typography } from '../theme';

type HomeScreenProps = {
  onOpenHistory: () => void;
};

export function HomeScreen({ onOpenHistory }: HomeScreenProps) {
  const [mode, setMode] = useState<PrototypeMode>('idle');
  const [activeSource, setActiveSource] = useState<TranscriptSource>('mic');
  const [sheetVisible, setSheetVisible] = useState(false);
  const [language, setLanguage] = useState(languageOptions[0]);
  const [speakerMode, setSpeakerMode] = useState(speakerOptions[0]);
  const [model, setModel] = useState(modelOptions[0]);
  const [inputSource, setInputSource] = useState(inputOptions[0]);
  const [punctuationEnabled, setPunctuationEnabled] = useState(true);
  const [capitalizationEnabled, setCapitalizationEnabled] = useState(false);

  useEffect(() => {
    if (mode !== 'processing') {
      return;
    }

    const timeout = setTimeout(() => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      setMode('ready');
    }, 1500);

    return () => clearTimeout(timeout);
  }, [mode]);

  const updateMode = (nextMode: PrototypeMode) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setMode(nextMode);
  };

  const handleRecordPress = () => {
    if (mode === 'processing') {
      return;
    }

    if (mode === 'recording') {
      updateMode('processing');
      return;
    }

    setActiveSource('mic');
    updateMode('recording');
  };

  const handleAudioPress = () => {
    setActiveSource('audio');
    updateMode('ready');
  };

  const handleYoutubePress = () => {
    setActiveSource('youtube');
    updateMode('ready');
  };

  const handleNewSession = () => {
    setActiveSource('mic');
    updateMode('idle');
  };

  const transcriptText = mode === 'recording' ? liveTranscript : transcriptBySource[activeSource];

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>ხმა ↔ ტექსტი</Text>

        <Pressable onPress={onOpenHistory} style={({ pressed }) => [styles.menuButton, pressed && styles.menuPressed]}>
          <Feather color={colors.text} name="menu" size={34} />
        </Pressable>
      </View>

      <View style={styles.actionRow}>
        <ActionButton icon="plus" label="ახალი სესია" onPress={handleNewSession} />
        <ActionButton
          icon="settings"
          label="პარამეტრები"
          onPress={() => setSheetVisible(true)}
          variant="outline"
        />
      </View>

      <View style={styles.contentArea}>
        <TranscriptPanel mode={mode} source={activeSource} text={transcriptText} />
      </View>

      <BottomActionBar
        mode={mode}
        onAudioPress={handleAudioPress}
        onRecordPress={handleRecordPress}
        onYoutubePress={handleYoutubePress}
      />

      <ConfigSheet
        capitalizationEnabled={capitalizationEnabled}
        inputSource={inputSource}
        language={language}
        model={model}
        onApply={() => setSheetVisible(false)}
        onCapitalizationToggle={() => setCapitalizationEnabled((current) => !current)}
        onClose={() => setSheetVisible(false)}
        onInputSourceChange={setInputSource}
        onLanguageChange={setLanguage}
        onModelChange={setModel}
        onPunctuationToggle={() => setPunctuationEnabled((current) => !current)}
        onSpeakerModeChange={setSpeakerMode}
        punctuationEnabled={punctuationEnabled}
        speakerMode={speakerMode}
        visible={sheetVisible}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'android' ? spacing.lg : spacing.md,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  menuButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuPressed: {
    opacity: 0.72,
  },
  actionRow: {
    marginTop: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contentArea: {
    flex: 1,
    marginTop: spacing.lg,
  },
});
