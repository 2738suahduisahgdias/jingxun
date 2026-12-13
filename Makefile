.PHONY: native check
check:
	python3.12 -B verify.py
native:
	cd 镜寻Demo工程 && clang -O2 -dynamiclib D05/probe.c -o D05/probe.dylib $$(pkg-config --cflags --libs libavformat libavcodec libavutil libswscale)
	cd 镜寻Demo工程 && clang -O2 -fblocks D07/events.c -framework CoreServices -framework CoreFoundation -o D07/events
	cd 镜寻Demo工程 && clang -O2 -fobjc-arc D07.1/trash_one.m -framework Foundation -o D07.1/trash_one
